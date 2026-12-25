import { useEffect, useRef } from 'react'

const TICK_COUNT = 25

export default function RingScrubber({
  orbitProgressRef,
  scrubDeltaRef,
  isDisabled = false,
}) {
  const trackRef = useRef(null)
  const needleRef = useRef(null)
  const tickRefs = useRef([])
  const lastXRef = useRef(null)
  const isDraggingRef = useRef(false)

  // Sync needle & proximity tick heights with 3D ring progress at 60fps without React re-renders
  useEffect(() => {
    let rafId = 0

    const update = () => {
      const p = orbitProgressRef?.current ?? 0

      if (needleRef.current) {
        needleRef.current.style.left = `${p * 100}%`
      }

      for (let i = 0; i < TICK_COUNT; i++) {
        const tick = tickRefs.current[i]
        if (!tick) continue
        const tickPos = i / (TICK_COUNT - 1)
        const dist = Math.abs(tickPos - p)
        const proximity = Math.max(0, 1 - dist * 4.5)
        const height = 6 + proximity * 10
        const opacity = 0.25 + proximity * 0.55
        tick.style.height = `${height}px`
        tick.style.opacity = String(opacity)
      }

      rafId = requestAnimationFrame(update)
    }

    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [orbitProgressRef])

  const handlePointerDown = (e) => {
    if (isDisabled) return
    isDraggingRef.current = true
    lastXRef.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || isDisabled) return
    if (lastXRef.current != null && scrubDeltaRef) {
      const dx = e.clientX - lastXRef.current
      scrubDeltaRef.current += dx
    }
    lastXRef.current = e.clientX
  }

  const handlePointerUp = (e) => {
    isDraggingRef.current = false
    lastXRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <div
      className={`w-full flex md:hidden justify-center pb-4 shrink-0 ${
        isDisabled ? 'pointer-events-none opacity-40' : ''
      }`}
    >
      <div
        ref={trackRef}
        role="slider"
        aria-label="Scrub poster ring"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative flex items-center justify-between w-[220px] h-10 px-4 rounded-full border border-white/15 bg-black/90 touch-none select-none cursor-grab active:cursor-grabbing"
      >
        <div className="relative flex items-center justify-between w-full h-5">
          {Array.from({ length: TICK_COUNT }, (_, i) => (
            <span
              key={i}
              ref={(el) => {
                tickRefs.current[i] = el
              }}
              className="w-[1.5px] rounded-full bg-white transition-none"
              style={{ height: '6px', opacity: 0.28 }}
            />
          ))}

          {/* Active White Indicator Needle */}
          <span
            ref={needleRef}
            aria-hidden="true"
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.45)] pointer-events-none"
            style={{ left: '0%' }}
          />
        </div>
      </div>
    </div>
  )
}
