import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Returns a ref containing scroll progress 0→1
 * Updated via GSAP ScrollTrigger (no React re-renders).
 */
export function useScrollProgress() {
  const progress = useRef(0)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: '#scroll-driver',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress
      },
    })

    return () => st.kill()
  }, [])

  return progress
}
