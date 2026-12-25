import { useEffect, useRef } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import gsap from 'gsap'
import RollingText from './RollingText.jsx'

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#instagram' },
  { label: 'Linkedin', href: '#linkedin' },
  { label: 'Behance', href: '#behance' },
  { label: 'X', href: '#x' },
]

const BACK_ARROW_TRANSITION =
  'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-full group-focus-visible:-translate-x-full'

function RevealLine({ children, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <span data-reveal-line className="block will-change-transform">
        {children}
      </span>
    </span>
  )
}

export default function PosterDetailModal({ detail, onClose }) {
  const containerRef = useRef(null)
  const imageRef = useRef(null)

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
      gsap.fromTo(
        imageRef.current,
        { scale: 1.05 },
        { scale: 1, duration: 0.75, ease: 'power3.out' }
      )

      const lines = containerRef.current?.querySelectorAll('[data-reveal-line]')
      if (lines?.length) {
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.75,
            stagger: 0.065,
            delay: 0.1,
            ease: 'power4.out',
          }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [detail.image])

  const descriptionLines = detail.descriptionLines ?? [detail.description]

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={detail.title}
      className="fixed inset-0 z-50 bg-black text-white flex flex-col md:flex-row overflow-y-auto md:overflow-hidden"
    >
      {/* Left Full-Bleed Poster Image */}
      <div className="w-full md:w-[43.5%] h-[46vh] md:h-full shrink-0 overflow-hidden bg-black">
        <img
          ref={imageRef}
          src={detail.image}
          alt={detail.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Editorial Details */}
      <div className="flex-1 flex flex-col justify-between px-5 py-5 sm:px-7 sm:py-6 min-h-[54vh] md:min-h-0">
        {/* Top Back Button */}
        <div>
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

        {/* Center Project Info */}
        <div className="my-auto py-8 md:pl-14 lg:pl-24 max-w-[540px]">
          <h1 className="font-serif font-normal text-[40px] sm:text-[52px] leading-[1.08] tracking-[-0.01em] text-white">
            <RevealLine>{detail.title}</RevealLine>
          </h1>

          <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.38] font-bold text-white max-w-[440px]">
            {descriptionLines.map((line) => (
              <RevealLine key={line}>{line}</RevealLine>
            ))}
          </p>

          <dl className="mt-5 text-[14px] sm:text-[15px] leading-[1.38] font-bold text-white">
            <RevealLine>Category: {detail.category}</RevealLine>
            <RevealLine>Services: {detail.services}</RevealLine>
            <RevealLine>Year: {detail.year}</RevealLine>
          </dl>
        </div>

        {/* Bottom Footer Bar */}
        <div className="flex items-center justify-between text-[13px] sm:text-[14px] font-bold text-white">
          <span>Vivek Visualss</span>

          <nav aria-label="Detail social links" className="flex items-center gap-3 sm:gap-4">
            {SOCIAL_LINKS.map((item) => (
              <a key={item.label} href={item.href} className="group text-white">
                <RollingText>{item.label}</RollingText>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}
