import { useRef, useEffect } from 'react'

export function ScrollIndicator({ scrollProgress }) {
  const ref = useRef()

  useEffect(() => {
    let raf
    const tick = () => {
      if (ref.current) {
        const p  = scrollProgress.current
        const op = p < 0.06 ? 1 : Math.max(0, 1 - (p - 0.06) / 0.06)
        ref.current.style.opacity = op
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <div ref={ref} className="scroll-indicator">
      <span>Scroll to Begin</span>
      <div className="scroll-mouse" />
    </div>
  )
}
