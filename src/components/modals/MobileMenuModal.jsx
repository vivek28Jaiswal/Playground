import { useEffect, useRef } from 'react'
import { X } from '@phosphor-icons/react'
import gsap from 'gsap'
import { useEscapeKey } from '../../hooks/useEscapeKey.js'
import RollingText from '../ui/RollingText.jsx'
import RevealLine from '../ui/RevealLine.jsx'
import ModalFooter from '../layout/ModalFooter.jsx'

export default function MobileMenuModal({ onClose, onGoHome, onOpenAbout, onOpenProjects }) {
  const containerRef = useRef(null)

  useEscapeKey(onClose)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )

      const lines = containerRef.current?.querySelectorAll('[data-menu-line]')
      if (lines?.length) {
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.65,
            stagger: 0.06,
            delay: 0.05,
            ease: 'power4.out',
          }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const items = [
    { label: 'Home', action: onGoHome },
    { label: 'About', action: onOpenAbout },
    { label: 'Projects', action: onOpenProjects },
  ]

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 h-dvh z-50 bg-black text-white flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-5"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-bold text-white">Vivek Visualss</span>

        <button
          type="button"
          onClick={onClose}
          className="group inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-[13px] font-medium leading-none cursor-pointer"
        >
          <RollingText>Close</RollingText>
          <X size={14} weight="regular" aria-hidden="true" />
        </button>
      </div>

      {/* Center Menu Links */}
      <nav aria-label="Mobile primary navigation" className="flex flex-col items-center gap-0">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              onClose()
              item.action?.()
            }}
            className="group font-serif font-normal text-[44px] leading-[0.95] text-white cursor-pointer"
          >
            <RevealLine attr="data-menu-line">
              <RollingText>{item.label}</RollingText>
            </RevealLine>
          </button>
        ))}
      </nav>

      <ModalFooter ariaLabel="Mobile menu social links" showBrand={false} />
    </div>
  )
}
