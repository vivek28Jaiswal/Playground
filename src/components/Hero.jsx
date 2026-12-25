import { useState } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { getPosterDetail } from '../data/posters.js'
import PosterRing3D from './PosterRing3D.jsx'
import PosterDetailModal from './PosterDetailModal.jsx'
import RollingText from './RollingText.jsx'

const ARROW_TRANSITION =
  'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full'

export default function Hero({ externalPaused = false }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selectedDetail = selectedIndex !== null ? getPosterDetail(selectedIndex) : null

  return (
    <>
      <main className="flex-1 flex flex-col items-center justify-between pt-2 pb-2">
        {/* 3D Floating Poster Sculpture */}
        <div className="flex-1 w-full min-h-[400px] flex">
          <PosterRing3D
            onSelectPoster={(idx) => setSelectedIndex(idx)}
            isPaused={externalPaused || selectedIndex !== null}
          />
        </div>

        {/* Bottom CTA */}
        <div className="relative z-10 pt-2">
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

      {selectedDetail && (
        <PosterDetailModal
          detail={selectedDetail}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </>
  )
}
