/**
 * Cutout rolling-text hover effect (requires a parent element with `group`).
 */
export default function RollingText({ children, className = '' }) {
  const transition =
    'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full'

  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      <span className={`block ${transition}`}>{children}</span>
      <span aria-hidden="true" className={`absolute left-0 top-full block ${transition}`}>
        {children}
      </span>
    </span>
  )
}
