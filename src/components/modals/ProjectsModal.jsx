import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useEscapeKey } from '../../hooks/useEscapeKey.js'
import { POSTER_IMAGES } from '../../data/posters.js'
import BackButton from '../ui/BackButton.jsx'
import ModalFooter from '../layout/ModalFooter.jsx'

export default function ProjectsModal({ onClose, onSelectProject, isDetailOpen = false }) {
  const containerRef = useRef(null)

  useEscapeKey(onClose, !isDetailOpen)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      )

      const titleLine = containerRef.current?.querySelector('[data-projects-title]')
      if (titleLine) {
        gsap.fromTo(
          titleLine,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.75, delay: 0.08, ease: 'power4.out' }
        )
      }

      const cards = containerRef.current?.querySelectorAll('[data-project-card]')
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.022,
            delay: 0.12,
            ease: 'power3.out',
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
      aria-label="Projects"
      className="subtle-scrollbar fixed inset-0 h-dvh z-40 bg-black text-white flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-5 overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 shrink-0">
        <BackButton onClick={onClose} />

        <span className="text-[13px] sm:text-[14px] font-bold text-white">
          ({String(POSTER_IMAGES.length).padStart(2, '0')} Works)
        </span>
      </div>

      {/* Header + 3:4 Poster Grid */}
      <div className="my-auto py-8 w-full max-w-[1360px] mx-auto">
        <h1 className="font-serif font-normal text-[38px] sm:text-[52px] leading-[1.08] tracking-[-0.01em] text-white mb-6">
          <span className="block overflow-hidden">
            <span data-projects-title className="block will-change-transform">
              (Projects)
            </span>
          </span>
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 sm:gap-4">
          {POSTER_IMAGES.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              data-project-card
              onClick={() => onSelectProject(idx)}
              className="group relative aspect-[3/4] w-full overflow-hidden bg-neutral-900 cursor-pointer text-left"
              aria-label={`Open project ${idx + 1}`}
            >
              <img
                src={src}
                alt={`Visual Playground ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 text-[11px] font-medium text-white bg-black/70 px-1.5 py-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
      </div>

      <ModalFooter ariaLabel="Projects social links" className="pt-4 shrink-0" />
    </div>
  )
}
