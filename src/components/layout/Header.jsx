import RollingText from '../ui/RollingText.jsx'
import { SOCIAL_LINKS } from '../../data/socials.js'

const NAV_LINKS = [
  { label: 'Home,', href: '#home' },
  { label: 'About,', href: '#about' },
  { label: 'Projects', href: '#projects' },
]

export default function Header({ onOpenAbout, onOpenProjects, onGoHome, isDisabled = false }) {
  return (
    <header
      className={`w-full flex flex-col gap-4 sm:gap-6 text-[13px] sm:text-[14px] leading-[1.3] font-bold md:flex-row md:items-start md:justify-between shrink-0 ${
        isDisabled ? 'pointer-events-none select-none' : ''
      }`}
    >
      {/* Left Cluster: Brand & Socials + Overview + Services */}
      <div className="flex flex-col gap-4 sm:gap-5 md:flex-row md:items-start md:gap-12 lg:gap-20 xl:gap-24">
        <div className="flex items-start justify-between md:flex-col shrink-0">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                onGoHome?.()
              }}
              className="w-fit text-white"
            >
              Vivek Visualss
            </a>

            <nav aria-label="Social links" className="mt-3 sm:mt-6 flex flex-row gap-3 md:flex-col md:gap-0 leading-[1.25]">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-fit text-white"
                >
                  <RollingText>{item.label}</RollingText>
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile Primary Navigation (top-right on mobile) */}
          <nav aria-label="Primary navigation mobile" className="flex md:hidden items-start gap-1 shrink-0">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (item.label === 'Home,') {
                    e.preventDefault()
                    onGoHome?.()
                  } else if (item.label === 'About,') {
                    e.preventDefault()
                    onOpenAbout?.()
                  } else if (item.label === 'Projects') {
                    e.preventDefault()
                    onOpenProjects?.()
                  }
                }}
                className="group text-white"
              >
                <RollingText>{item.label}</RollingText>
              </a>
            ))}
          </nav>
        </div>

        {/* Overview / Bio */}
        <div className="max-w-[330px]">
          <p className="text-white">
            Web Designer &amp; Interaction Enthusiast. Crafting digital experiences for 10+ brands
            with a love for details, motion, and meaningful interactions.
          </p>
        </div>

        {/* Services */}
        <div className="hidden sm:block shrink-0">
          <p className="text-white">
            Design, Development
            <br />
            And Motion.
          </p>
        </div>
      </div>

      {/* Desktop Primary Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex items-start gap-1 shrink-0 md:justify-end"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => {
              if (item.label === 'Home,') {
                e.preventDefault()
                onGoHome?.()
              } else if (item.label === 'About,') {
                e.preventDefault()
                onOpenAbout?.()
              } else if (item.label === 'Projects') {
                e.preventDefault()
                onOpenProjects?.()
              }
            }}
            className="group text-white"
          >
            <RollingText>{item.label}</RollingText>
          </a>
        ))}
      </nav>
    </header>
  )
}
