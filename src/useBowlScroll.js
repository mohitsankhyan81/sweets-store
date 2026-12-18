import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

/** Bowl position per section: x / y in vw / vh (centre), tilt in degrees. */
const DESKTOP = [
  { x: 71, y: 52, rot: 16, scale: 1.05, opacity: 1 }, // hero
  { x: 24, y: 52, rot: -14, scale: 0.92, opacity: 1 }, // categories / about
  { x: 50, y: 54, rot: 0, scale: 1.1, opacity: 1 }, // latest arrivals
  { x: 27, y: 56, rot: 8, scale: 0.88, opacity: 1 }, // footer – first of two bowls
]
const MOBILE = [
  { x: 50, y: 70, rot: 14, scale: 0.95, opacity: 1 },
  { x: 80, y: 20, rot: -14, scale: 0.55, opacity: 0.3 },
  { x: 50, y: 52, rot: 0, scale: 0.9, opacity: 0.22 },
  { x: 30, y: 40, rot: 8, scale: 0.7, opacity: 1 },
]

export default function useBowlScroll({ bowlRef, spinRef, haloRef, sectionRefs }) {
  useLayoutEffect(() => {
    const bowl = bowlRef.current
    const spin = spinRef.current
    const halo = haloRef.current
    const sections = sectionRefs.current.filter(Boolean)
    if (!bowl || !spin || !halo || sections.length < 4) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /* ---------- buttery smooth scrolling ---------- */
    let lenis
    let lenisTick
    if (!reducedMotion) {
      lenis = new Lenis({ lerp: 0.1 })
      lenis.on('scroll', ScrollTrigger.update)
      lenisTick = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(lenisTick)
      gsap.ticker.lagSmoothing(0)
    }
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView()
    }
    document.addEventListener('click', onClick)

    const mm = gsap.matchMedia()

    mm.add(
      { isDesktop: '(min-width: 768px)', isMobile: '(max-width: 767px)' },
      (ctx) => {
        const { isMobile } = ctx.conditions
        const reduce = reducedMotion
        const P = isMobile ? MOBILE : DESKTOP
        const px = (v) => (v * window.innerWidth) / 100
        const py = (v) => (v * window.innerHeight) / 100
        const place = (p) => ({ x: () => px(p.x), y: () => py(p.y), scale: p.scale, opacity: p.opacity })

        gsap.set(bowl, { xPercent: -50, yPercent: -50, force3D: true })
        gsap.set(spin, { transformPerspective: 1000, transformOrigin: '50% 60%' })
        gsap.set(bowl, place(P[0]))

        /* ---------- intro ---------- */
        gsap.fromTo(
          spin,
          { rotation: P[0].rot, rotationY: reduce ? 0 : -320, scale: reduce ? 1 : 0.2, opacity: 0 },
          { rotation: P[0].rot, rotationY: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' },
        )
        if (!reduce) {
          gsap.from('.hero-h1 .w > span', { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.07, delay: 0.15 })
          gsap.from('.hero-copy .fade', { y: 26, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.9 })
        }

        /* ---------- bowl hand-over between sections ---------- */
        for (let i = 0; i < P.length - 1; i++) {
          const a = P[i]
          const b = P[i + 1]
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: sections[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          tl.fromTo(bowl, { ...place(a), immediateRender: false }, { ...place(b), ease: 'power2.inOut', immediateRender: false }, 0)
          tl.fromTo(
            spin,
            { rotation: a.rot, rotationY: 0, immediateRender: false },
            { rotation: b.rot, rotationY: reduce ? 0 : 360, ease: 'power2.inOut', immediateRender: false },
            0,
          )
        }

        /* ---------- orbiting toppings (falling in on load, swirling out between sections) ---------- */
        const all = [...halo.querySelectorAll('.top')]
        const list = isMobile ? all.slice(0, 7) : all
        all.forEach((el) => (el.style.display = list.includes(el) ? '' : 'none'))
        const cfg = list.map((el, i) => ({
          el,
          a0: (i / list.length) * 360 + (i % 2 ? 18 : 0),
          dir: i % 2 ? 1 : -1,
          k: 0.92 + (i % 3) * 0.14,
          sc: 0.8 + (i % 4) * 0.13,
          r0: (i * 47) % 360,
          drop: reduce ? 0 : 1,
          z: 0,
        }))
        if (!reduce) cfg.forEach((c, i) => gsap.to(c, { drop: 0, duration: 1.4, delay: 0.6 + i * 0.07, ease: 'bounce.out' }))

        let offs = []
        let vh = window.innerHeight
        let W = bowl.offsetWidth
        const measure = () => {
          offs = sections.map((s) => s.offsetTop)
          vh = window.innerHeight
          W = bowl.offsetWidth
        }
        measure()
        ScrollTrigger.addEventListener('refresh', measure)

        let smoothT = 0
        const haloTick = () => {
          const y = window.scrollY
          let t = 0
          for (let i = 0; i < offs.length - 1; i++) {
            const a = offs[i + 1] - vh
            if (y >= offs[i + 1]) t = i + 1
            else {
              if (y > a) t = i + (y - a) / vh
              break
            }
          }
          smoothT += (t - smoothT) * 0.08
          const burst = Math.sin(Math.PI * (smoothT % 1))
          const time = gsap.ticker.time
          for (const c of cfg) {
            const ang = ((c.a0 + smoothT * 140 * c.dir + (reduce ? 0 : time * 7 * c.dir)) * Math.PI) / 180
            const rx = W * (0.56 + 0.5 * burst) * c.k
            const ry = W * (0.4 + 0.3 * burst) * c.k
            const x = Math.cos(ang) * rx
            const yy = Math.sin(ang) * ry - W * 0.12 - c.drop * vh * 0.95
            const depth = Math.sin(ang)
            const s = c.sc * (0.85 + 0.2 * depth) * (isMobile ? 0.75 : 1)
            c.el.style.transform = `translate3d(${x.toFixed(1)}px,${yy.toFixed(1)}px,0) rotate(${(c.r0 + smoothT * 90 * c.dir).toFixed(1)}deg) scale(${s.toFixed(3)})`
            const z = depth > 0 ? 2 : 0
            if (z !== c.z) {
              c.el.style.zIndex = z
              c.z = z
            }
          }
        }
        gsap.ticker.add(haloTick)

        /* ---------- footer: bowls settle, candy rain ---------- */
        const rain = sections[3].querySelectorAll('.rain .r')
        const bowlTwo = sections[3].querySelector('.bowl-two')
        ScrollTrigger.create({
          trigger: sections[3],
          start: 'top 55%',
          once: true,
          onEnter: () => {
            if (reduce) {
              gsap.set([...rain, bowlTwo], { opacity: 1 })
              return
            }
            gsap.fromTo(spin, { scaleX: 1.08, scaleY: 0.9 }, { scaleX: 1, scaleY: 1, duration: 1.5, ease: 'elastic.out(1,0.35)', delay: 0.1 })
            gsap.fromTo(bowlTwo, { y: -vh * 0.7, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'bounce.out' })
            gsap.fromTo(
              rain,
              { y: () => -vh * 0.9, opacity: 0, rotation: () => gsap.utils.random(-200, 200) },
              {
                y: 0,
                opacity: 1,
                rotation: (_, el) => Number(el.dataset.r) || 0,
                duration: 1.5,
                ease: 'bounce.out',
                stagger: { each: 0.06, from: 'random' },
                delay: 0.25,
              },
            )
          },
        })

        return () => {
          gsap.ticker.remove(haloTick)
          ScrollTrigger.removeEventListener('refresh', measure)
        }
      },
    )

    const onReady = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(onReady)
    window.addEventListener('load', onReady)

    return () => {
      window.removeEventListener('load', onReady)
      document.removeEventListener('click', onClick)
      mm.revert()
      if (lenis) {
        gsap.ticker.remove(lenisTick)
        lenis.destroy()
      }
    }
  }, [bowlRef, spinRef, haloRef, sectionRefs])
}
