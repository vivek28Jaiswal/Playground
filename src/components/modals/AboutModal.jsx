import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useEscapeKey } from '../../hooks/useEscapeKey.js'
import BackButton from '../ui/BackButton.jsx'
import RevealLine from '../ui/RevealLine.jsx'
import ModalFooter from '../layout/ModalFooter.jsx'

export default function AboutModal({ onClose }) {
  const containerRef = useRef(null)

  useEscapeKey(onClose)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      )

      const lines = containerRef.current?.querySelectorAll('[data-about-line]')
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
  }, [])

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="About me"
      className="fixed inset-0 h-dvh z-50 bg-black text-white flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-5 overflow-y-auto subtle-scrollbar"
    >
      {/* Center Bio Block */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-2 py-8">
        <h1 className="font-serif font-normal text-[38px] sm:text-[52px] leading-[1.08] tracking-[-0.01em] text-white">
          <RevealLine attr="data-about-line">(About me)</RevealLine>
        </h1>

        <p className="mt-4 max-w-[490px] text-[13px] sm:text-[15px] leading-[1.35] font-bold text-white">
          <RevealLine attr="data-about-line">
            I&apos;m a Web Designer passionate about creating engaging websites,
          </RevealLine>
          <RevealLine attr="data-about-line">
            exploring interactions, and experimenting with motion. I&apos;ve had
          </RevealLine>
          <RevealLine attr="data-about-line">
            the opportunity to work with 10+ brands and bring different ideas
          </RevealLine>
          <RevealLine attr="data-about-line">
            to life. Outside of work, I share my creative journey and
          </RevealLine>
          <RevealLine attr="data-about-line">
            experiments on{' '}
            <a
              href="https://www.instagram.com/vivekvisualss"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 text-white"
            >
              Instagram.
            </a>
          </RevealLine>
        </p>

        <div className="mt-6">
          <BackButton onClick={onClose} />
        </div>
      </div>

      <ModalFooter ariaLabel="About social links" className="shrink-0" />
    </div>
  )
}
