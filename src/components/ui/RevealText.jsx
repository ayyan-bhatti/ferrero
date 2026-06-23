import { useRef, useEffect } from 'react'

export function RevealText({ scrollProgress }) {
  const ref = useRef()

  useEffect(() => {
    let raf
    const tick = () => {
      if (ref.current) {
        const p  = scrollProgress.current
        const ap = p < 0.6 ? 0 : p < 0.68 ? (p - 0.6) / 0.08 : p < 0.78 ? 1 : Math.max(0, 1 - (p - 0.78) / 0.06)
        ref.current.style.opacity   = ap
        ref.current.style.transform = `translate(-50%, -50%) translateY(${p < 0.64 ? (1 - (p - 0.6) / 0.04) * 25 : 0}px)`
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
      style={{ top: '16%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0 }}
    >
      <p className="eyebrow">The Revelation</p>
      <div className="gold-rule" />
      <h2>Layers of<br /><em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Perfection</em></h2>
      <p className="subline" style={{ marginTop: '1rem' }}>
        Crafted with a whole roasted hazelnut at heart
      </p>
    </div>
  )
}
