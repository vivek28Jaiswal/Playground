import { List } from '@phosphor-icons/react'
import RollingText from '../ui/RollingText.jsx'
import { SOCIAL_LINKS } from '../../data/socials.js'

const NAV_LINKS = [
  { label: 'Home,', href: '#home' },
  { label: 'About,', href: '#about' },
  { label: 'Projects', href: '#projects' },
]

export default function Header({
  onOpenAbout,
  onOpenProjects,
  onGoHome,
  onOpenMenu,
  isDisabled = false,
}) {
  return (
    <header
      className={`w-full text-[13px] sm:text-[14px] leading-[1.3] font-bold shrink-0 ${
        isDisabled ? 'pointer-events-none select-none' : ''
      }`}
    >
      {/* Mobile Top Bar */}
      <div className="flex md:hidden items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            onGoHome?.()
          }}
          className="text-[14px] font-bold text-white"
        >
          Vivek Visualss
        </a>

        <button
          type="button"
          onClick={onOpenMenu}
          className="group inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-[13px] font-medium leading-none cursor-pointer"
        >
          <RollingText>Menu</RollingText>
          <List size={15} weight="regular" aria-hidden="true" />
        </button>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:flex md:flex-row md:items-start md:justify-between">
        {/* Left Cluster: Brand & Socials + Overview + Services */}
        <div className="flex flex-row items-start gap-12 lg:gap-20 xl:gap-24">
          <div className="flex flex-col shrink-0">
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

            <nav aria-label="Social links" className="mt-6 flex flex-col leading-[1.25]">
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

          {/* Overview / Bio */}
          <div className="max-w-[330px]">
            <p className="text-white">
              Web Designer &amp; Interaction Enthusiast. Crafting digital experiences for 10+ brands
              with a love for details, motion, and meaningful interactions.
            </p>
          </div>

          {/* Services */}
          <div className="shrink-0">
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
          className="flex items-start gap-1 shrink-0 justify-end"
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
      </div>
    </header>
  )
}
