import { useLayoutEffect, useMemo, useRef, useState } from 'react'

/**
 * Splits text (and optional inline links) into exact rendered visual lines
 * so GSAP cutout reveals animate cleanly line-by-line at any viewport width.
 */
export default function RevealParagraph({
  segments,
  className = '',
  attr = 'data-reveal-line',
  onReady,
}) {
  const measureRef = useRef(null)
  const [lines, setLines] = useState(null)

  const words = useMemo(() => {
    const out = []
    segments.forEach((seg) => {
      if (typeof seg === 'string') {
        seg
          .trim()
          .split(/\s+/)
          .forEach((word) => {
            if (word) out.push({ text: word })
          })
      } else if (seg && seg.text) {
        seg.text
          .trim()
          .split(/\s+/)
          .forEach((word) => {
            if (word) out.push({ text: word, href: seg.href, className: seg.className })
          })
      }
    })
    return out
  }, [segments])

  useLayoutEffect(() => {
    const el = measureRef.current
    if (!el) return

    const spans = Array.from(el.children)
    if (!spans.length) return

    const grouped = []
    let currentTop = null
    let currentLine = []

    spans.forEach((span, idx) => {
      const top = span.offsetTop
      if (currentTop === null || Math.abs(top - currentTop) <= 2) {
        currentTop = top
        currentLine.push(words[idx])
      } else {
        grouped.push(currentLine)
        currentTop = top
        currentLine = [words[idx]]
      }
    })

    if (currentLine.length) {
      grouped.push(currentLine)
    }

    setLines(grouped)
    onReady?.()
  }, [words, onReady])

  const dataAttr = { [attr]: true }

  return (
    <p className={className}>
      {!lines ? (
        <span ref={measureRef} className="block opacity-0">
          {words.map((w, i) => (
            <span key={i} className="inline-block mr-[0.26em]">
              {w.text}
            </span>
          ))}
        </span>
      ) : (
        lines.map((line, lineIdx) => (
          <span key={lineIdx} className="block overflow-hidden">
            <span {...dataAttr} className="block will-change-transform">
              {line.map((w, wordIdx) => {
                const space = wordIdx < line.length - 1 ? ' ' : ''
                return w.href ? (
                  <span key={wordIdx}>
                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={w.className}
                    >
                      {w.text}
                    </a>
                    {space}
                  </span>
                ) : (
                  <span key={wordIdx}>
                    {w.text}
                    {space}
                  </span>
                )
              })}
            </span>
          </span>
        ))
      )}
    </p>
  )
}
