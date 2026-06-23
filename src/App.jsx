import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Ingredient Cards Data ──────────────────────────────────────
const CARDS = [
  { img: '/images/hazelnut_card.png',  eyebrow: 'The Heart', title: 'Whole Hazelnut',    sub: 'Italian · Hand-selected · Roasted' },
  { img: '/images/chocolate_card.png', eyebrow: 'The Coat',  title: 'Finest Milk Chocolate', sub: 'Artisan · Tempered · Enrobed' },
  { img: '/images/wafer_card.png',     eyebrow: 'The Shell', title: 'Crunchy Wafer',     sub: 'Crispy · Delicate · Layered' },
  { img: '/images/filling_card.png',   eyebrow: 'The Soul',  title: 'Velvety Filling',   sub: 'Praline · Smooth · Golden' },
]

// ─── Multi-Layer Gold Dust Particle Canvas ────────────────────────
function GoldDust({ canvasRef }) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width  = window.innerWidth
    let h = canvas.height = window.innerHeight
    let raf
    let opacity = 0
    let scrollSpeedFactor = 1.0
    let burstScale = 1.0

    // Generate 150 particles split into 3 distinct depth layers
    const particles = Array.from({ length: 150 }, () => {
      // 0 = Background (small, slow), 1 = Midground (medium, normal), 2 = Foreground (bokeh, large, fast)
      const layer = Math.random() < 0.18 ? 2 : (Math.random() < 0.45 ? 0 : 1)
      
      let r, vy, vx, baseOpacity
      if (layer === 2) {
        // Foreground bokeh
        r = Math.random() * 8 + 6
        vy = -(Math.random() * 0.9 + 0.4)
        vx = (Math.random() - 0.5) * 0.5
        baseOpacity = Math.random() * 0.12 + 0.04
      } else if (layer === 0) {
        // Background dust
        r = Math.random() * 0.8 + 0.4
        vy = -(Math.random() * 0.15 + 0.05)
        vx = (Math.random() - 0.5) * 0.1
        baseOpacity = Math.random() * 0.35 + 0.15
      } else {
        // Midground sparkles
        r = Math.random() * 1.8 + 1.0
        vy = -(Math.random() * 0.4 + 0.15)
        vx = (Math.random() - 0.5) * 0.3
        baseOpacity = Math.random() * 0.5 + 0.25
      }

      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r,
        vx,
        vy,
        layer,
        baseOpacity,
        life: Math.random(),
      }
    })

    const onResize = () => {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    // Expose control API methods on the ref object
    canvasRef._setOpacity = (val) => { opacity = val }
    canvasRef._setScrollSpeed = (val) => { scrollSpeedFactor = val }
    canvasRef._triggerBurst = () => { burstScale = 4.5 }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      
      // Decay burst scale back to 1.0
      burstScale += (1.0 - burstScale) * 0.04
      const currentSpeed = scrollSpeedFactor * burstScale

      particles.forEach(p => {
        p.x += p.vx * (1 + (currentSpeed - 1) * 0.2)
        p.y += p.vy * currentSpeed

        p.life -= 0.0018
        if (p.life <= 0 || p.y < -20 || p.x < -20 || p.x > w + 20) {
          p.x = Math.random() * w
          p.y = h + 20
          p.life = 0.6 + Math.random() * 0.4
        }

        const alpha = p.life * opacity * p.baseOpacity
        if (alpha <= 0) return

        ctx.beginPath()
        if (p.layer === 2) {
          // Foreground blurred bokeh with soft radial gradient
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
          g.addColorStop(0, `rgba(232, 204, 122, ${alpha})`)
          g.addColorStop(0.3, `rgba(232, 204, 122, ${alpha * 0.4})`)
          g.addColorStop(1, `rgba(232, 204, 122, 0)`)
          ctx.fillStyle = g
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.layer === 0) {
          // Background tiny dust
          ctx.fillStyle = `rgba(201, 168, 76, ${alpha})`
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // Midground sparkles with glow shadow
          ctx.fillStyle = `rgba(240, 223, 160, ${alpha})`
          ctx.shadowBlur = 4
          ctx.shadowColor = `rgba(232, 204, 122, ${alpha})`
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0 // reset
        }
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [canvasRef])

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
    />
  )
}

// ─── Main App Component ──────────────────────────────────────────
export default function App() {
  // Backgrounds & Canvas
  const bgWalnutRef    = useRef()
  const bgSilkRef      = useRef()
  const particleRef    = useRef()

  // 3D Viewport elements
  const viewportRef    = useRef()
  const shadowRef      = useRef()
  const auraRef        = useRef()

  // Product layers
  const closedBoxRef   = useRef()
  const openBoxRef     = useRef()
  const wrappedRef     = useRef()
  const unwrappedRef   = useRef()
  const halvedRef      = useRef()
  const shineRefs      = useRef([])

  // UI labels & cards
  const labelHeroRef   = useRef()
  const labelUnveilRef = useRef()
  const labelRevealRef = useRef()
  const scrollCtaRef   = useRef()
  const progressRef    = useRef()
  const cardsStackRef  = useRef()
  const cardRefs       = useRef([])

  // Pagination refs
  const pagDotsRef     = useRef([])
  const pagNumsRef     = useRef([])

  useEffect(() => {
    /* ── Entrance Animation: Fade in Hero Elements ─────────── */
    gsap.fromTo(
      labelHeroRef.current,
      { opacity: 0, y: 35 },
      { opacity: 1, y: 0, duration: 1.6, ease: 'power3.out', delay: 0.3 }
    )

    gsap.fromTo(
      closedBoxRef.current,
      { opacity: 0, scale: 0.88, rotateX: -10, rotateY: 10 },
      { opacity: 1, scale: 0.95, rotateX: 8, rotateY: -5, duration: 1.8, ease: 'power3.out', delay: 0.2 }
    )

    /* ── Reactive Mouse Parallax (3D Perspective Tilt) ─────── */
    const viewport = viewportRef.current
    const walnut   = bgWalnutRef.current
    const silk     = bgSilkRef.current
    const shadow   = shadowRef.current
    const canvas   = particleRef.current

    if (viewport) {
      gsap.set(viewport, { transformPerspective: 1200, transformStyle: 'preserve-3d' })

      // quickTo setters for 60fps tracking
      const xTo = gsap.quickTo(viewport, 'rotateY', { duration: 0.75, ease: 'power2.out' })
      const yTo = gsap.quickTo(viewport, 'rotateX', { duration: 0.75, ease: 'power2.out' })
      
      const bgWalnutX = gsap.quickTo(walnut, 'x', { duration: 1.1, ease: 'power2.out' })
      const bgWalnutY = gsap.quickTo(walnut, 'y', { duration: 1.1, ease: 'power2.out' })

      const bgSilkX = gsap.quickTo(silk, 'x', { duration: 1.1, ease: 'power2.out' })
      const bgSilkY = gsap.quickTo(silk, 'y', { duration: 1.1, ease: 'power2.out' })

      const shadowX = gsap.quickTo(shadow, 'x', { duration: 0.85, ease: 'power2.out' })
      const shadowY = gsap.quickTo(shadow, 'y', { duration: 0.85, ease: 'power2.out' })

      const canvasX = gsap.quickTo(canvas, 'x', { duration: 0.9, ease: 'power2.out' })
      const canvasY = gsap.quickTo(canvas, 'y', { duration: 0.9, ease: 'power2.out' })

      const onMouseMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2
        const y = (e.clientY / window.innerHeight - 0.5) * 2

        xTo(x * 12)
        yTo(-y * 12)

        bgWalnutX(-x * 20)
        bgWalnutY(-y * 20)

        bgSilkX(-x * 14)
        bgSilkY(-y * 14)

        shadowX(x * 7)
        shadowY(y * 4)

        canvasX(-x * 8)
        canvasY(-y * 8)
      }

      window.addEventListener('mousemove', onMouseMove)
      
      // Cleanup event listener
      return () => window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  useEffect(() => {
    /* ── Progress Indicators & Scroll Damping ────────────────── */
    const progressST = ScrollTrigger.create({
      trigger: '#scroll-driver',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress
        // Progress bar scale
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${p})`
        }
        // Active pagination state
        const sectionIdx =
          p < 0.18 ? 0 :
          p < 0.36 ? 1 :
          p < 0.54 ? 2 :
          p < 0.72 ? 3 : 4

        pagDotsRef.current.forEach((d, i) => d?.classList.toggle('active', i === sectionIdx))
        pagNumsRef.current.forEach((n, i) => n?.classList.toggle('active', i === sectionIdx))

        // Dynamic particle speed scaling based on scroll velocity
        const vel = Math.abs(self.getVelocity())
        const speedFactor = Math.min(1.0 + vel * 0.0016, 6.0)
        if (particleRef.current && particleRef.current._setScrollSpeed) {
          particleRef.current._setScrollSpeed(speedFactor)
        }
      },
    })

    /* ── Unified GSAP Scroll Timeline (Damped scrub: 1.2s) ───── */
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scroll-driver',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
      },
    })

    // Set timeline length to 100 seconds for precise decimal mappings
    tl.duration(100)

    // ── Phase 1: Hero Closed Box (0s → 18s) ───────────────────
    tl.to(scrollCtaRef.current, { opacity: 0, duration: 6 }, 2)
    tl.to(labelHeroRef.current, { opacity: 0, y: -25, duration: 8 }, 8)

    // ── Phase 2: Unveiling Open Box (18s → 36s) ───────────────
    // Walnut wood table fades out, golden silk background rises
    tl.to(bgWalnutRef.current, { opacity: 0, duration: 8 }, 14)
    tl.to(bgSilkRef.current,   { opacity: 1, duration: 10 }, 16)

    // Closed Box shrinks and rotates out of perspective
    tl.to(closedBoxRef.current, {
      opacity: 0,
      scale: 0.84,
      rotateX: -20,
      translateZ: -60,
      y: -20,
      duration: 10,
      ease: 'power1.inOut'
    }, 15)

    // Open Box scales and rotates into view
    tl.fromTo(openBoxRef.current,
      { opacity: 0, scale: 0.84, rotateX: -20, translateZ: -60, y: 20 },
      { opacity: 1, scale: 1.0, rotateX: 8, translateZ: 40, y: 0, duration: 10, ease: 'power2.out' },
      18
    )

    // Light sheen reflections flash across the glass lid
    tl.fromTo('.shine-overlay',
      { backgroundPosition: '0% 0%' },
      { backgroundPosition: '100% 100%', duration: 12 },
      18
    )

    // Unveiling typography labels
    tl.fromTo(labelUnveilRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 8 },
      20
    )

    // Unveiling labels fade out before next section
    tl.to(labelUnveilRef.current, { opacity: 0, y: -15, duration: 6 }, 30)

    // ── Phase 3: Rising Chocolate (36s → 54s) ──────────────────
    // Open Box scales down and sinks into base
    tl.to(openBoxRef.current, {
      opacity: 0,
      scale: 0.72,
      translateZ: -50,
      y: 60,
      rotateX: -15,
      duration: 10,
      ease: 'power1.inOut'
    }, 34)

    // Wrapped chocolate rises from box center
    tl.fromTo(wrappedRef.current,
      { opacity: 0, scale: 0.4, y: 140, translateZ: 0, rotateY: -90 },
      { opacity: 1, scale: 1.05, y: 0, translateZ: 110, rotateY: 0, duration: 12, ease: 'back.out(1.1)' },
      36
    )

    // Table shadow shrinks and blurs representing altitude
    tl.to(shadowRef.current, {
      scale: 0.45,
      opacity: 0.35,
      filter: 'blur(16px)',
      duration: 12,
      ease: 'power2.out'
    }, 36)

    // Ambient particles ramp up in density
    tl.to({}, {
      duration: 14,
      onUpdate: function() {
        if (particleRef.current && particleRef.current._setOpacity) {
          particleRef.current._setOpacity(this.progress() * 0.85)
        }
      }
    }, 36)

    // Trigger Gold Dust particle burst when chocolate rises
    tl.call(() => {
      if (particleRef.current && particleRef.current._triggerBurst) {
        particleRef.current._triggerBurst()
      }
    }, null, 46)

    // ── Phase 4: Unwrapping & Reveal (54s → 72s) ───────────────
    // Wrapped chocolate rotates 180 degrees
    tl.to(wrappedRef.current, { rotateY: 180, duration: 12 }, 52)
    // Smooth cross-dissolve to unwrapped chocolate
    tl.to(wrappedRef.current, { opacity: 0, duration: 6 }, 56)
    
    tl.fromTo(unwrappedRef.current,
      { opacity: 0, scale: 1.05, rotateY: 0, translateZ: 110 },
      { opacity: 1, scale: 1.05, rotateY: 180, translateZ: 110, duration: 12 },
      52
    )

    // Flash shine reflection sweep across gold wrap
    tl.fromTo(shineRefs.current[1],
      { backgroundPosition: '0% 0%' },
      { backgroundPosition: '100% 100%', duration: 10 },
      54)

    // Reveal typography label fades in
    tl.fromTo(labelRevealRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 8 },
      56
    )

    // Aura gold backdrop starts glowing
    tl.to(auraRef.current, { opacity: 1, scale: 1.1, duration: 10 }, 54)

    // Trigger particle burst on wrapper unveil
    tl.call(() => {
      if (particleRef.current && particleRef.current._triggerBurst) {
        particleRef.current._triggerBurst()
      }
    }, null, 58)

    // ── Phase 5: Halved Bite Reveal (72s → 88s) ─────────────────
    // Unwrapped chocolate spins another 180 degrees
    tl.to(unwrappedRef.current, { rotateY: 360, duration: 12 }, 70)
    // Cross-fades into halved chocolate
    tl.to(unwrappedRef.current, { opacity: 0, duration: 6 }, 73)

    tl.fromTo(halvedRef.current,
      { opacity: 0, scale: 1.05, rotateY: 180, translateZ: 110 },
      { opacity: 1, scale: 1.05, rotateY: 360, translateZ: 110, duration: 12 },
      70
    )

    // Background aura glows stronger
    tl.to(auraRef.current, { scale: 1.25, duration: 12 }, 72)

    // Trigger burst on bite reveal
    tl.call(() => {
      if (particleRef.current && particleRef.current._triggerBurst) {
        particleRef.current._triggerBurst()
      }
    }, null, 75)

    // Halved label fades out
    tl.to(labelRevealRef.current, { opacity: 0, y: -15, duration: 6 }, 82)

    // ── Phase 6: Ingredient Cards Split (88s → 100s) ───────────
    // Halved chocolate shifts left, rotating to face cards
    tl.to(halvedRef.current, {
      x: '-16vw',
      scale: 0.85,
      rotateY: 340,
      duration: 10,
      ease: 'power2.inOut'
    }, 86)

    // Shadow moves left to stay aligned below chocolate
    tl.to(shadowRef.current, {
      x: '-16vw',
      scale: 0.38,
      duration: 10,
      ease: 'power2.inOut'
    }, 86)

    // Staggered entry for ingredient card list
    cardRefs.current.forEach((card, i) => {
      tl.fromTo(card,
        { x: 160, opacity: 0, rotation: 6 - i * 1.5 },
        { x: 0, opacity: 1, rotation: (i - 1.5) * 1.2, duration: 7, ease: 'power2.out' },
        86 + i * 2.5
      )
    })

    return () => {
      progressST.kill()
      tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <>
      {/* ── Fixed 3D Stage ────────────────────────────────────────── */}
      <div id="stage">

        {/* Parallax Backgrounds */}
        <div ref={bgWalnutRef} className="bg-walnut" />
        <div ref={bgSilkRef}   className="bg-silk" />

        {/* Floating Particle Glow Dust */}
        <GoldDust canvasRef={particleRef} />

        {/* 3D Centered Viewport */}
        <div className="viewport-container">
          <div ref={viewportRef} className="product-viewport">
            
            {/* Ambient Aura Background Glow */}
            <div ref={auraRef} className="product-aura" />
            
            {/* Dynamic 3D Drop Shadow */}
            <div ref={shadowRef} className="product-shadow" />

            {/* Closed Box */}
            <div ref={closedBoxRef} className="product-layer box-shadow-wrap" style={{ opacity: 1 }}>
              <img src="/images/closed_box.png" alt="Ferrero Rocher Box Closed" draggable="false" />
              <div ref={el => shineRefs.current[0] = el} className="shine-overlay" />
            </div>

            {/* Open Box */}
            <div ref={openBoxRef} className="product-layer box-shadow-wrap">
              <img src="/images/open_box.png" alt="Ferrero Rocher Box Open" draggable="false" />
            </div>

            {/* Wrapped Chocolate */}
            <div ref={wrappedRef} className="product-layer blended-choco">
              <img src="/images/user_wrapped.jpg" alt="Ferrero Rocher Chocolate Wrapped" draggable="false" />
            </div>

            {/* Unwrapped Chocolate */}
            <div ref={unwrappedRef} className="product-layer blended-choco">
              <img src="/images/user_unwrapped.jpg" alt="Ferrero Rocher Chocolate Unwrapped" draggable="false" />
              <div ref={el => shineRefs.current[1] = el} className="shine-overlay" />
            </div>

            {/* Halved Chocolate */}
            <div ref={halvedRef} className="product-layer blended-choco">
              <img src="/images/user_halved.jpg" alt="Ferrero Rocher Chocolate Halved" draggable="false" />
              <div ref={el => shineRefs.current[2] = el} className="shine-overlay" />
            </div>

          </div>
        </div>

      </div>

      {/* ── Ingredient Cards (Fixed Right Side) ──────────────────── */}
      <div ref={cardsStackRef} className="cards-stack">
        {CARDS.map((c, i) => (
          <div
            key={i}
            ref={el => cardRefs.current[i] = el}
            className="ingredient-card"
            style={{ opacity: 0 }}
          >
            <img className="card-img" src={c.img} alt={c.title} draggable="false" />
            <div className="card-body">
              <div className="card-eyebrow">{c.eyebrow}</div>
              <div className="card-gold-line" />
              <div className="card-title">{c.title}</div>
              <div className="card-gold-line" style={{ marginTop: '0.4rem' }} />
              <div className="card-subtitle">{c.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Typography UI Overlays ─────────────────────────────────── */}
      <div id="ui-overlay">

        {/* Logo */}
        <div className="logo-mark">
          <span>Ferrero · Rocher</span>
        </div>

        {/* Hero Label */}
        <div ref={labelHeroRef} id="label-hero" className="phase-label" style={{ opacity: 0 }}>
          <p className="eyebrow">Est. 1982 · Alba, Italy</p>
          <div className="gold-rule" />
          <h1 className="main-title">Ferrero<br />Rocher</h1>
          <div className="gold-rule" />
          <p className="subline">The golden experience</p>
        </div>

        {/* Scroll CTA */}
        <div ref={scrollCtaRef} className="scroll-cta" style={{ opacity: 0.85 }}>
          <div className="cta-line" />
          <span>Scroll to begin the journey</span>
        </div>

        {/* Unveiling Label */}
        <div ref={labelUnveilRef} id="label-unveiling" className="phase-label" style={{ textAlign: 'center' }}>
          <span className="section-label">The Unveiling</span>
          <div className="gold-rule" style={{ margin: '0.8rem auto' }} />
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1.8rem, 4vw, 3.5rem)',
            fontWeight: 300,
            letterSpacing: '0.06em',
            color: 'var(--cream)',
            lineHeight: 1.2
          }}>
            Every Detail<br />
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Perfected</em>
          </div>
        </div>

        {/* Reveal Label */}
        <div ref={labelRevealRef} id="label-reveal" className="phase-label" style={{ textAlign: 'center' }}>
          <span className="section-label">The Reveal</span>
          <div className="gold-rule" style={{ margin: '0.8rem auto' }} />
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2rem, 4.5vw, 4rem)',
            fontWeight: 300,
            letterSpacing: '0.06em',
            color: 'var(--cream)',
            lineHeight: 1.2
          }}>
            Layers of<br />
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Perfection</em>
          </h2>
        </div>

      </div>

      {/* ── Scroll Progress Line ───────────────────────────────────── */}
      <div ref={progressRef} className="progress-bar" />

      {/* ── Custom Pagination Dots ─────────────────────────────────── */}
      <div className="pagination">
        {['01', '02', '03', '04', '05'].map((n, i) => (
          <div key={i} className="pag-item">
            <span ref={el => pagNumsRef.current[i] = el} className={`pag-num ${i === 0 ? 'active' : ''}`}>
              {n}
            </span>
            <div ref={el => pagDotsRef.current[i] = el} className={`pag-dot ${i === 0 ? 'active' : ''}`} />
          </div>
        ))}
      </div>

      {/* Invisible scroll distance driver */}
      <div id="scroll-driver" aria-hidden="true" />
    </>
  )
}
