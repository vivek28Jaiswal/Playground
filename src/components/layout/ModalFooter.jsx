import RollingText from '../ui/RollingText.jsx'
import { SOCIAL_LINKS } from '../../data/socials.js'

export default function ModalFooter({
  ariaLabel = 'Social links',
  showBrand = true,
  className = '',
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 text-[13px] sm:text-[14px] font-bold text-white ${className}`}
    >
      {showBrand && <span>Vivek Visualss</span>}

      <nav
        aria-label={ariaLabel}
        className={`flex items-center ${showBrand ? 'gap-3 sm:gap-4' : 'w-full justify-between'}`}
      >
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
  )
}
