import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { POSTER_IMAGES } from '../../data/posters.js'
import {
  POSTER_FRAGMENT_SHADER,
  POSTER_VERTEX_SHADER,
  buildPosterConfigs,
  getBaseCameraZ,
} from './posterRingConfig.js'

gsap.registerPlugin(CustomEase)

CustomEase.create('posterFluid', 'M0,0 C0.42,0 0.14,1 1,1')
CustomEase.create('posterExpo', 'M0,0 C0.16,1 0.3,1 1,1')

function ResponsiveCamera({ cameraZRef, isAnimatingRef }) {
  const { camera, size } = useThree()

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1)
    const targetZ = getBaseCameraZ(size.width, size.height)
    camera.fov = aspect < 0.75 ? 46 : 42
    camera.updateProjectionMatrix()

    if (!isAnimatingRef.current) {
      camera.position.z = targetZ
    }
    cameraZRef.current = targetZ
  }, [camera, size.width, size.height, cameraZRef, isAnimatingRef])

  return null
}

function PosterSculpture({
  textures,
  cameraZRef,
  isAnimatingRef,
  onSelectPoster,
  onIntroComplete,
  isPaused,
}) {
  const { camera } = useThree()
  const ringGroupRef = useRef(null)
  const meshRefs = useRef([])
  const materialRefs = useRef([])
  const targetBoostRef = useRef(0)
  const smoothBoostRef = useRef(0)
  const isHoveredRef = useRef(false)
  const hoverFactorRef = useRef(1)
  const onIntroCompleteRef = useRef(onIntroComplete)
  onIntroCompleteRef.current = onIntroComplete
  const springFlexRef = useRef({ pos: 0, vel: 0 })
  const sharedFlexUniforms = useMemo(
    () => ({
      uFlex: { value: 0 },
      uTime: { value: 0 },
    }),
    []
  )
  const motionRef = useRef({
    spinSpeed: 0,
    orbitOffset: 0,
    floatBlend: 0,
  })

  const planeGeo = useMemo(() => new THREE.PlaneGeometry(1, 1, 12, 16), [])

  useEffect(() => {
    return () => {
      planeGeo.dispose()
    }
  }, [planeGeo])

  const posterConfigs = useMemo(() => buildPosterConfigs(textures), [textures])

  useEffect(() => {
    if (!posterConfigs.length) return

    motionRef.current.spinSpeed = 0
    motionRef.current.orbitOffset = 0
    motionRef.current.floatBlend = 0
    springFlexRef.current = { pos: 0, vel: 0 }
    sharedFlexUniforms.uFlex.value = 0
    isAnimatingRef.current = true

    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.set(0, 0, 0)
    }

    const targetCamZ = cameraZRef.current

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false
        },
      })

      camera.position.set(0, 0, targetCamZ)

      // Initialize: card 0 visible dead-center; all cards aligned strictly at [0, 0, +Z]
      posterConfigs.forEach((cfg, i) => {
        const mesh = meshRefs.current[i]
        if (!mesh) return

        mesh.position.set(0, 0, cfg.stackPos[2])
        mesh.rotation.set(0, 0, 0)
        mesh.scale.set(cfg.width * cfg.stackScale, cfg.height * cfg.stackScale, 1)
        mesh.visible = i === 0
      })

      // 01 — Rapid Image Sequence (0.00s -> 0.88s)
      const switchInterval = 0.22
      const leadCount = Math.min(4, posterConfigs.length)

      for (let i = 1; i < leadCount; i++) {
        const mesh = meshRefs.current[i]
        if (!mesh) continue
        tl.set(mesh, { visible: true }, i * switchInterval)
      }

      // 02 — Compact Card Stack (0.88s -> 1.12s)
      const cascadeStart = leadCount * switchInterval
      for (let i = leadCount; i < posterConfigs.length; i++) {
        const mesh = meshRefs.current[i]
        if (!mesh) continue

        const t = cascadeStart + (i - leadCount) * 0.012
        tl.set(mesh, { visible: true }, t)
      }

      // 03 & 04 — Smooth Scale-Down & Curved Orbital Unfolding -> Tilted 3D Ring
      const unfoldStart = 1.24

      posterConfigs.forEach((cfg, i) => {
        const mesh = meshRefs.current[i]
        if (!mesh) return

        const proxy = { p: 0 }
        const stagger = i * 0.015

        tl.to(
          proxy,
          {
            p: 1,
            duration: 1.45,
            ease: 'posterFluid',
            onUpdate: () => {
              const p = proxy.p
              const angle = THREE.MathUtils.lerp(cfg.startAngle, cfg.finalAngle, p)
              const rx = cfg.finalRx * p
              const ry = cfg.finalRy * p

              const rawX = Math.cos(angle) * rx
              const rawY = Math.sin(angle) * ry
              const ringX = rawX * Math.cos(cfg.tiltRad) - rawY * Math.sin(cfg.tiltRad)
              const ringY = rawX * Math.sin(cfg.tiltRad) + rawY * Math.cos(cfg.tiltRad)

              const x = THREE.MathUtils.lerp(cfg.stackPos[0], ringX, p)
              const y = THREE.MathUtils.lerp(cfg.stackPos[1], ringY, p)
              const z = THREE.MathUtils.lerp(cfg.stackPos[2], cfg.finalZ, p)

              mesh.position.set(x, y, z)
            },
          },
          unfoldStart + stagger
        )

        tl.to(
          mesh.rotation,
          {
            x: cfg.finalRot[0],
            y: cfg.finalRot[1],
            z: cfg.finalRot[2],
            duration: 1.4,
            ease: 'posterFluid',
          },
          unfoldStart + stagger
        )

        tl.to(
          mesh.scale,
          {
            x: cfg.width * cfg.finalScale,
            y: cfg.height * cfg.finalScale,
            z: 1,
            duration: 1.45,
            ease: 'posterFluid',
          },
          unfoldStart + stagger
        )
      })

      // 05 — Continuous Motion & Scroll-Reactive Paper Physics
      tl.to(
        motionRef.current,
        {
          spinSpeed: 0.24,
          floatBlend: 1,
          duration: 1.4,
          ease: 'posterExpo',
          onStart: () => {
            onIntroCompleteRef.current?.()
          },
        },
        '>'
      )
    })

    let lastTouchY = null

    const onWheel = (e) => {
      if (motionRef.current.spinSpeed <= 0) return
      const delta = e.deltaY !== 0 ? e.deltaY : e.deltaX
      targetBoostRef.current = THREE.MathUtils.clamp(
        targetBoostRef.current + delta * 0.011,
        -2.8,
        2.8
      )
    }

    const onTouchStart = (e) => {
      lastTouchY = e.touches[0]?.clientY ?? null
    }

    const onTouchMove = (e) => {
      if (motionRef.current.spinSpeed <= 0) return
      const y = e.touches[0]?.clientY
      if (y == null) return
      if (lastTouchY != null) {
        const dy = lastTouchY - y
        targetBoostRef.current = THREE.MathUtils.clamp(
          targetBoostRef.current + dy * 0.028,
          -2.8,
          2.8
        )
      }
      lastTouchY = y
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      ctx.revert()
      isAnimatingRef.current = false
      document.body.style.cursor = 'auto'
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [posterConfigs, camera, cameraZRef, isAnimatingRef, sharedFlexUniforms])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const blend = motionRef.current.floatBlend

    targetBoostRef.current = THREE.MathUtils.damp(targetBoostRef.current, 0, 2.8, dt)
    smoothBoostRef.current = THREE.MathUtils.damp(
      smoothBoostRef.current,
      targetBoostRef.current,
      8.5,
      dt
    )
    hoverFactorRef.current = THREE.MathUtils.damp(
      hoverFactorRef.current,
      isHoveredRef.current ? 0 : 1,
      9.0,
      dt
    )

    const effectiveSpeed =
      motionRef.current.spinSpeed > 0 && !isPaused
        ? (motionRef.current.spinSpeed + smoothBoostRef.current) * hoverFactorRef.current
        : 0

    if (motionRef.current.spinSpeed > 0 && !isPaused) {
      motionRef.current.orbitOffset += effectiveSpeed * dt
    }

    // 2nd-order damped spring physics driven only by faster scroll velocity
    const activeBoost =
      motionRef.current.spinSpeed > 0 && !isPaused
        ? smoothBoostRef.current * hoverFactorRef.current
        : 0
    const absBoost = Math.abs(activeBoost)
    const flexDrive =
      absBoost > 0.04
        ? Math.sign(activeBoost) * Math.pow(absBoost - 0.04, 1.05) * 0.75
        : 0

    const spring = springFlexRef.current
    const stiffness = 42
    const damping = 8.0
    const accel = (flexDrive - spring.pos) * stiffness - spring.vel * damping
    spring.vel += accel * dt
    spring.pos += spring.vel * dt

    const elapsed = state.clock.elapsedTime
    sharedFlexUniforms.uFlex.value = spring.pos * blend
    sharedFlexUniforms.uTime.value = elapsed

    if (blend <= 0 && motionRef.current.spinSpeed <= 0) return

    const orbitOffset = motionRef.current.orbitOffset

    for (let i = 0; i < posterConfigs.length; i++) {
      const mesh = meshRefs.current[i]
      const cfg = posterConfigs[i]
      if (!mesh) continue

      const angle = cfg.finalAngle - orbitOffset
      const cosTilt = Math.cos(cfg.tiltRad)
      const sinTilt = Math.sin(cfg.tiltRad)
      const rawX = Math.cos(angle) * cfg.finalRx
      const rawY = Math.sin(angle) * cfg.finalRy

      mesh.position.x = rawX * cosTilt - rawY * sinTilt
      mesh.position.y = rawX * sinTilt + rawY * cosTilt

      const wave = Math.sin(elapsed * cfg.floatSpeed + cfg.floatPhase)
      mesh.position.z = cfg.finalZ + wave * 0.018 * blend
    }
  })

  return (
    <group ref={ringGroupRef}>
      {posterConfigs.map((cfg, i) => (
        <mesh
          key={`${POSTER_IMAGES[i]}-${i}`}
          ref={(el) => {
            meshRefs.current[i] = el
          }}
          geometry={planeGeo}
          onPointerOver={(e) => {
            e.stopPropagation()
            if (motionRef.current.spinSpeed <= 0) return
            isHoveredRef.current = true
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={(e) => {
            e.stopPropagation()
            isHoveredRef.current = false
            document.body.style.cursor = 'auto'
          }}
          onClick={(e) => {
            e.stopPropagation()
            if (motionRef.current.spinSpeed <= 0) return
            isHoveredRef.current = false
            document.body.style.cursor = 'auto'
            onSelectPoster?.(i)
          }}
        >
          <shaderMaterial
            ref={(el) => {
              materialRefs.current[i] = el
            }}
            side={THREE.DoubleSide}
            vertexShader={POSTER_VERTEX_SHADER}
            fragmentShader={POSTER_FRAGMENT_SHADER}
            uniforms={{
              uMap: { value: cfg.texture },
              uRepeat: { value: cfg.texture.repeat },
              uOffset: { value: cfg.texture.offset },
              uFlex: sharedFlexUniforms.uFlex,
              uTime: sharedFlexUniforms.uTime,
            }}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function PosterRing3D({ onSelectPoster, onIntroComplete, isPaused = false }) {
  const [textures, setTextures] = useState([])
  const cameraZRef = useRef(11.0)
  const isAnimatingRef = useRef(false)

  useEffect(() => {
    let active = true
    const loader = new THREE.TextureLoader()
    loader.setCrossOrigin('anonymous')
    const loaded = new Array(POSTER_IMAGES.length)
    let remaining = POSTER_IMAGES.length

    POSTER_IMAGES.forEach((src, index) => {
      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace
          tex.anisotropy = 4
          tex.minFilter = THREE.LinearMipmapLinearFilter
          tex.magFilter = THREE.LinearFilter

          // Crop-fit (object-fit: cover) into uniform 3:4 poster ratio
          const img = tex.image
          if (img && img.width && img.height) {
            const imgAspect = img.width / img.height
            const targetAspect = 3 / 4
            if (imgAspect > targetAspect) {
              const rx = targetAspect / imgAspect
              tex.repeat.set(rx, 1)
              tex.offset.set((1 - rx) / 2, 0)
            } else {
              const ry = imgAspect / targetAspect
              tex.repeat.set(1, ry)
              tex.offset.set(0, (1 - ry) / 2)
            }
          }

          tex.needsUpdate = true
          loaded[index] = tex
          remaining -= 1
          if (remaining === 0 && active) {
            setTextures(loaded.filter(Boolean))
          }
        },
        undefined,
        () => {
          remaining -= 1
          if (remaining === 0 && active) {
            setTextures(loaded.filter(Boolean))
          }
        }
      )
    })

    return () => {
      active = false
      loaded.forEach((tex) => tex?.dispose())
    }
  }, [])

  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[380px]">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 11.0], fov: 42, near: 1, far: 50 }}
        style={{ background: '#000000' }}
      >
        <color attach="background" args={['#000000']} />
        <ResponsiveCamera cameraZRef={cameraZRef} isAnimatingRef={isAnimatingRef} />

        {textures.length > 0 && (
          <PosterSculpture
            textures={textures}
            cameraZRef={cameraZRef}
            isAnimatingRef={isAnimatingRef}
            onSelectPoster={onSelectPoster}
            onIntroComplete={onIntroComplete}
            isPaused={isPaused}
          />
        )}
      </Canvas>
    </div>
  )
}
