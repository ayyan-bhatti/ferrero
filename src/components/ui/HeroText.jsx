import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export function HeroText({ scrollProgress }) {
  const ref = useRef()

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(ref.current.children,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.6, stagger: 0.18, ease: 'power3.out', delay: 0.3 }
    )
  }, [])

  // Fade out on scroll (driven by rAF check)
  useEffect(() => {
    let raf
    const tick = () => {
      if (ref.current) {
        const p = scrollProgress.current
        const op = p < 0.12 ? 1 : Math.max(0, 1 - (p - 0.12) / 0.1)
        const ty = -p * 80
        ref.current.style.opacity = op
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
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
    >
      <p className="eyebrow">Est. 1982 · Alba, Italy</p>
      <div className="gold-rule" />
      <h1 className="glow-gold">Ferrero<br />Rocher</h1>
      <div className="gold-rule" />
      <p className="subline">The golden experience</p>
    </div>
  )
}
