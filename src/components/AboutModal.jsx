import { useEffect, useRef } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import gsap from 'gsap'
import RollingText from './RollingText.jsx'
import { SOCIAL_LINKS } from '../data/socials.js'

const BACK_ARROW_TRANSITION =
  'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-full group-focus-visible:-translate-x-full'

function RevealLine({ children, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <span data-about-line className="block will-change-transform">
        {children}
      </span>
    </span>
  )
}

export default function AboutModal({ onClose }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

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
      className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-5"
    >
      {/* Center Bio Block */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
        <h1 className="font-serif font-normal text-[40px] sm:text-[52px] leading-[1.08] tracking-[-0.01em] text-white">
          <RevealLine>(About me)</RevealLine>
        </h1>

        <p className="mt-4 max-w-[490px] text-[14px] sm:text-[15px] leading-[1.35] font-bold text-white">
          <RevealLine>I&apos;m a Web Designer passionate about creating engaging websites,</RevealLine>
          <RevealLine>exploring interactions, and experimenting with motion. I&apos;ve had</RevealLine>
          <RevealLine>the opportunity to work with 10+ brands and bring different ideas</RevealLine>
          <RevealLine>to life. Outside of work, I share my creative journey and</RevealLine>
          <RevealLine>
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
          <button
            type="button"
            onClick={onClose}
            className="group inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-[13px] font-medium leading-none cursor-pointer"
          >
            <span className="relative inline-flex size-3.5 overflow-hidden" aria-hidden="true">
              <ArrowLeft size={14} weight="regular" className={`block ${BACK_ARROW_TRANSITION}`} />
              <ArrowLeft
                size={14}
                weight="regular"
                className={`absolute left-full top-0 block ${BACK_ARROW_TRANSITION}`}
              />
            </span>
            <RollingText>Back [Esc]</RollingText>
          </button>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="flex items-center justify-between text-[13px] sm:text-[14px] font-bold text-white">
        <span>Vivek Visualss</span>

        <nav aria-label="About social links" className="flex items-center gap-3 sm:gap-4">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-white"
            >
              <RollingText>{item.label}</RollingText>
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
