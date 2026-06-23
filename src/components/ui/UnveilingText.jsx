import { useRef, useEffect } from 'react'

export function UnveilingText({ scrollProgress }) {
  const ref = useRef()

  useEffect(() => {
    let raf
    const tick = () => {
      if (ref.current) {
        const p   = scrollProgress.current
        // Appear 0.2→0.28, hold, fade 0.48→0.56
        const ap  = p < 0.2 ? 0 : p < 0.28 ? (p - 0.2) / 0.08 : p < 0.48 ? 1 : Math.max(0, 1 - (p - 0.48) / 0.08)
        ref.current.style.opacity   = ap
        const ty = (p < 0.24 ? (1 - (p - 0.2) / 0.04) * 30 : 0)
        ref.current.style.transform = `translate(-50%, -50%) translateY(${ty}px)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <div
      ref={ref}
      className="phase-text"
      style={{ top: '18%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0 }}
    >
      <p className="eyebrow">The Unveiling</p>
      <div className="gold-rule" />
      <h2>Every Detail<br /><em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Perfected</em></h2>
    </div>
  )
}
