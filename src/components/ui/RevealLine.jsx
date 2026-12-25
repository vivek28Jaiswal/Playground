/**
 * Masked line container for GSAP vertical cutout reveal animations.
 */
export default function RevealLine({ children, className = '', attr = 'data-reveal-line' }) {
  const dataAttr = { [attr]: true }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <span {...dataAttr} className="block will-change-transform">
        {children}
      </span>
    </span>
  )
}
