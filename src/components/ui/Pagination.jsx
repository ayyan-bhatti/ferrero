import { useRef, useEffect } from 'react'

const SECTIONS = [
  { label: '01', name: 'Closed Box' },
  { label: '02', name: 'Unveiling' },
  { label: '03', name: 'Rising' },
  { label: '04', name: 'Reveal' },
  { label: '05', name: 'Ingredients' },
]

const THRESHOLDS = [0, 0.2, 0.4, 0.6, 0.8]

export function Pagination({ scrollProgress }) {
  const dotsRef = useRef([])
  const numRef  = useRef()

  useEffect(() => {
    let raf
    const tick = () => {
      const p   = scrollProgress.current
      const idx = THRESHOLDS.reduce((acc, t, i) => (p >= t ? i : acc), 0)
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return
        dot.classList.toggle('active', i === idx)
      })
      if (numRef.current) {
        numRef.current.textContent = SECTIONS[idx]?.label ?? '01'
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <div className="pagination">
      <span ref={numRef} className="pagination-number">01</span>
      {SECTIONS.map((s, i) => (
        <div
          key={i}
          ref={el => dotsRef.current[i] = el}
          className={`pagination-dot ${i === 0 ? 'active' : ''}`}
          title={s.name}
        />
      ))}
    </div>
  )
}
