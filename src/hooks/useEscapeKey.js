import { useEffect } from 'react'

/**
 * Invokes `onEscape` when the Escape key is pressed while `enabled` is true.
 */
export function useEscapeKey(onEscape, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onEscape, enabled])
}
