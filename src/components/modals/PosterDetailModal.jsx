import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useEscapeKey } from '../../hooks/useEscapeKey.js'
import BackButton from '../ui/BackButton.jsx'
import RevealLine from '../ui/RevealLine.jsx'
import RevealParagraph from '../ui/RevealParagraph.jsx'
import ModalFooter from '../layout/ModalFooter.jsx'

export default function PosterDetailModal({ detail, onClose }) {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const [paraReady, setParaReady] = useState(false)
  const handleParaReady = useCallback(() => setParaReady(true), [])

  useEscapeKey(onClose)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      )
      gsap.fromTo(
        imageRef.current,
        { scale: 1.05 },
        { scale: 1, duration: 0.75, ease: 'power3.out' }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [detail.image])

  useLayoutEffect(() => {
    if (!paraReady) return

    const ctx = gsap.context(() => {
      const lines = containerRef.current?.querySelectorAll('[data-reveal-line]')
      if (lines?.length) {
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.75,
            stagger: 0.065,
            delay: 0.08,
            ease: 'power4.out',
          }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [paraReady, detail.image])

  const descriptionText = (detail.descriptionLines ?? [detail.description]).join(' ')

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={detail.title}
      className="subtle-scrollbar fixed inset-0 h-dvh z-50 bg-black text-white flex flex-col md:flex-row overflow-y-auto md:overflow-hidden"
    >
      {/* Left Full-Bleed Poster Image */}
      <div className="w-full md:w-[43.5%] h-[42dvh] sm:h-[46dvh] md:h-dvh shrink-0 overflow-hidden bg-black">
        <img
          ref={imageRef}
          src={detail.image}
          alt={detail.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Editorial Details */}
      <div className="flex-1 flex flex-col justify-between px-4 py-4 sm:px-7 sm:py-6 min-h-[58dvh] md:min-h-0 md:h-dvh">
        <div className="shrink-0">
          <BackButton onClick={onClose} />
        </div>

        {/* Center Project Info */}
        <div className="my-auto py-6 sm:py-8 md:pl-14 lg:pl-24 max-w-[540px]">
          <h1 className="font-serif font-normal text-[38px] sm:text-[52px] leading-[1.08] tracking-[-0.01em] text-white">
            <RevealLine>{detail.title}</RevealLine>
          </h1>

          <RevealParagraph
            segments={[descriptionText]}
            onReady={handleParaReady}
            className="mt-4 text-[13px] sm:text-[15px] leading-[1.38] font-bold text-white max-w-[440px]"
          />

          <dl className="mt-5 text-[13px] sm:text-[15px] leading-[1.38] font-bold text-white">
            <RevealLine>Category: {detail.category}</RevealLine>
            <RevealLine>Services: {detail.services}</RevealLine>
            <RevealLine>Year: {detail.year}</RevealLine>
          </dl>
        </div>

        <ModalFooter ariaLabel="Detail social links" className="shrink-0" />
      </div>
    </div>
  )
}
