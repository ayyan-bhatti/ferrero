import { useRef, useEffect } from 'react'
import gsap from 'gsap'

const CARDS = [
  {
    number: '01',
    title: 'Whole Hazelnut',
    desc: 'Carefully selected · Hand-roasted · Italian origin',
    detail: 'The golden heart of every Ferrero Rocher, a whole roasted hazelnut of rare quality sourced from the finest orchards.',
  },
  {
    number: '02',
    title: 'Crunchy Wafer',
    desc: 'Delicate · Crispy · Enrobed in chocolate',
    detail: 'A masterfully thin wafer shell enrobes the hazelnut, creating the iconic contrast of textures with every bite.',
  },
  {
    number: '03',
    title: 'Velvety Filling',
    desc: 'Smooth · Praline · Milk chocolate blend',
    detail: 'A silken chocolate praline filling surrounds the core — rich, slow-crafted and impossibly smooth.',
  },
  {
    number: '04',
    title: 'Milk Chocolate',
    desc: 'Artisan · Tempered · Gold foil wrapped',
    detail: 'The finest milk chocolate forms the outer sphere, tempered to achieve the perfect snap and luminous golden finish.',
  },
]

export function IngredientCards({ scrollProgress }) {
  const wrapRef  = useRef()
  const cardRefs = useRef([])
  const animated = useRef(false)

  useEffect(() => {
    // Initially hide all cards
    cardRefs.current.forEach((card, i) => {
      if (card) {
        gsap.set(card, { x: 120, opacity: 0, rotation: 8 - i * 2 })
      }
    })

    let raf
    const tick = () => {
      const p = scrollProgress.current

      // Wrapper visibility from p=0.78
      if (wrapRef.current) {
        const wrapOp = Math.max(0, Math.min(1, (p - 0.78) / 0.06))
        wrapRef.current.style.pointerEvents = wrapOp > 0.1 ? 'auto' : 'none'
        wrapRef.current.style.opacity = wrapOp > 0 ? 1 : 0
      }

      // Trigger card stagger animation once
      if (p >= 0.82 && !animated.current) {
        animated.current = true
        cardRefs.current.forEach((card, i) => {
          if (card) {
            gsap.to(card, {
              x: 0,
              opacity: 1,
              rotation: (i - 1.5) * 1.5, // slight editorial tilt per card
              duration: 0.7,
              delay: i * 0.12,
              ease: 'power3.out',
            })
          }
        })
      }

      // Reset if scrolled back above 0.76
      if (p < 0.76 && animated.current) {
        animated.current = false
        cardRefs.current.forEach((card, i) => {
          if (card) {
            gsap.to(card, { x: 120, opacity: 0, rotation: 8 - i * 2, duration: 0.4 })
          }
        })
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <div ref={wrapRef} className="ingredient-cards-wrapper" style={{ opacity: 0 }}>
      {CARDS.map((card, i) => (
        <div
          key={i}
          ref={el => cardRefs.current[i] = el}
          className="ingredient-card"
          style={{ zIndex: CARDS.length - i }}
        >
          <div className="card-number">{card.number}</div>
          <div className="card-gold-accent" />
          <div className="card-title">{card.title}</div>
          <div className="card-desc">{card.desc}</div>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '0.78rem',
            color: 'var(--sand)',
            lineHeight: '1.7',
            marginTop: '0.8rem',
            fontStyle: 'italic',
          }}>
            {card.detail}
          </p>
        </div>
      ))}
    </div>
  )
}
