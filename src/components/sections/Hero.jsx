import { useRef } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import PosterRing3D from '../three/PosterRing3D.jsx'
import RollingText from '../ui/RollingText.jsx'
import RingScrubber from '../ui/RingScrubber.jsx'

const ARROW_TRANSITION =
  'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full'

export default function Hero({
  onSelectPoster,
  onIntroComplete,
  isPaused = false,
  isDisabled = false,
}) {
  const orbitProgressRef = useRef(0)
  const scrubDeltaRef = useRef(0)

  return (
    <main className="flex-1 min-h-0 flex flex-col items-center justify-between pt-2 pb-1 sm:pb-2">
      {/* 3D Floating Poster Sculpture */}
      <div className="flex-1 min-h-0 w-full flex">
        <PosterRing3D
          onSelectPoster={onSelectPoster}
          onIntroComplete={onIntroComplete}
          orbitProgressRef={orbitProgressRef}
          scrubDeltaRef={scrubDeltaRef}
          isPaused={isPaused}
        />
      </div>

      {/* Mobile Interactive Scrubber */}
      <RingScrubber
        orbitProgressRef={orbitProgressRef}
        scrubDeltaRef={scrubDeltaRef}
        isDisabled={isDisabled}
      />

      {/* Mobile Bio & Services (positioned above CTA like reference) */}
      <p className="w-full md:hidden pb-4 text-[12.5px] tracking-[-0.015em] leading-[1.35] font-bold text-white shrink-0">
        Web Designer &amp; Interaction Enthusiast. Crafting digital experiences for 10+ brands
        with a love for details, motion, and meaningful interactions. Design, Development And
        Motion.
      </p>

      {/* Bottom CTA */}
      <div className={`relative z-10 pt-1 md:pt-2 shrink-0 ${isDisabled ? 'pointer-events-none select-none' : ''}`}>
        <a
          href="https://www.instagram.com/vivekvisualss"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full bg-white text-black px-5 py-2.5 text-[14px] font-medium leading-[1.15]"
        >
          <RollingText>Let&apos;s Talk</RollingText>
          <span className="relative inline-flex size-4 overflow-hidden" aria-hidden="true">
            <ArrowUpRight size={16} weight="regular" className={`block ${ARROW_TRANSITION}`} />
            <ArrowUpRight
              size={16}
              weight="regular"
              className={`absolute -left-full top-full block ${ARROW_TRANSITION}`}
            />
          </span>
        </a>
      </div>
    </main>
  )
}
