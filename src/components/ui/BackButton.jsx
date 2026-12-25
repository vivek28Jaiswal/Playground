import { ArrowLeft } from '@phosphor-icons/react'
import RollingText from './RollingText.jsx'

const BACK_ARROW_TRANSITION =
  'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-full group-focus-visible:-translate-x-full'

export default function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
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
  )
}
