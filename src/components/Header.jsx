import RollingText from './RollingText.jsx'

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#instagram' },
  { label: 'Linkedin', href: '#linkedin' },
  { label: 'Behance', href: '#behance' },
  { label: 'X', href: '#x' },
]

const NAV_LINKS = [
  { label: 'Home,', href: '#home' },
  { label: 'About,', href: '#about' },
  { label: 'Projects', href: '#projects' },
]

export default function Header() {
  return (
    <header className="w-full flex flex-col gap-6 text-[13px] sm:text-[14px] leading-[1.3] font-bold md:flex-row md:items-start md:justify-between">
      {/* Left Cluster: Brand & Socials + Overview + Services */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12 lg:gap-20 xl:gap-24">
        <div className="flex flex-col shrink-0">
          <a href="#home" className="w-fit text-white">
            Vivek Visualss
          </a>

          <nav aria-label="Social links" className="mt-6 flex flex-col leading-[1.25]">
            {SOCIAL_LINKS.map((item) => (
              <a key={item.label} href={item.href} className="group w-fit text-white">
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

      {/* Right Navigation */}
      <nav
        aria-label="Primary navigation"
        className="flex items-start gap-1 shrink-0 md:justify-end"
      >
        {NAV_LINKS.map((item) => (
          <a key={item.label} href={item.href} className="group text-white">
            <RollingText>{item.label}</RollingText>
          </a>
        ))}
      </nav>
    </header>
  )
}
