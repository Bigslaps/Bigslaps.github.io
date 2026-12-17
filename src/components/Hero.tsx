import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, scrollToTarget } from '../lib/motion'
import ShaderMedia from './ShaderMedia'
import { person, affiliations } from '../data'

const sections = [
  { label: 'Research', href: '#research' },
  { label: 'Conferences', href: '#conferences' },
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/**
 * The bigslaps home spread (portrait · profile · big links). On scroll the
 * portrait pill grows to fill the screen and the research statement appears.
 */
export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!ready) return
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.hero-media', { scale: 0.6, opacity: 0, duration: 1.6 }, 0)
      .from('.hero-media-inner', { scale: 1.5, duration: 2 }, 0)
      .from('.hero-name .w > span', { yPercent: 115, duration: 1.3, stagger: 0.06 }, 0.1)
      .from('.hero-profile .fx', { y: 18, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.3)
      .from('.hero-links a span', { yPercent: 110, duration: 1.2, stagger: 0.06 }, 0.2)
      .from('.hero-hint', { opacity: 0, duration: 1 }, 1)
  }, { scope: root, dependencies: [ready] })

  useGSAP(() => {
    const slot = root.current!.querySelector<HTMLElement>('.hero-slot')!
    const pin = root.current!.querySelector<HTMLElement>('.hero-pin')!
    const rect = () => {
      const a = slot.getBoundingClientRect(), b = pin.getBoundingClientRect()
      return { left: a.left - b.left, top: a.top - b.top, width: a.width, height: a.height }
    }
    gsap.set('.hero-media', { ...rect(), borderRadius: () => Math.min(rect().width, rect().height) / 2 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: '+=130%', scrub: 1,
        pin: pin, anticipatePin: 1, invalidateOnRefresh: true,
        onRefreshInit: () => { gsap.set('.hero-media', { ...rect() }) },
      },
    })
    tl.fromTo('.hero-media',
      { left: () => rect().left, top: () => rect().top, width: () => rect().width, height: () => rect().height,
        borderRadius: () => Math.min(rect().width, rect().height) / 2 },
      { left: 0, top: 0, width: () => pin.clientWidth, height: () => pin.clientHeight, borderRadius: 0, ease: 'power2.inOut', duration: 1 }, 0)
      .to('.hero-profile, .hero-links, .hero-hint', { opacity: 0, y: -30, ease: 'power2.in', duration: 0.35, stagger: 0.04 }, 0)
      .fromTo('.hero-overlay .ov', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.3, ease: 'power3.out' }, 0.66)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, { scope: root })

  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToTarget(href) }

  return (
    <section ref={root} className="hero" id="top">
      <div className="hero-pin">
        <div className="hero-spread container">
          <div className="hero-slot" aria-hidden="true" />

          <div className="hero-profile">
            <p className="hero-field fx">{person.lenses}</p>
            <h1 className="hero-name" aria-label={person.name}>
              <span className="w"><span>{person.first}</span></span>{' '}
              <span className="w"><span>{person.last}</span></span>
            </h1>
            <p className="hero-role fx">
              {person.role} at the{' '}
              <a href={affiliations[0].href} target="_blank" rel="noreferrer">Stanford Graduate School of Business</a>, the{' '}
              <a href={affiliations[1].href} target="_blank" rel="noreferrer">Stanford GSB Tax Lab</a>, and the{' '}
              <a href={affiliations[2].href} target="_blank" rel="noreferrer">Hoover Institution’s State and Local Governance Initiative</a>.
            </p>
            <p className="hero-lead fx">{person.statement}</p>
            <p className="hero-reach fx">
              <a href={`mailto:${person.emails.stanford}`} className="ruby">{person.emails.stanford}</a>
              <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </p>
          </div>

          <nav className="hero-links" aria-label="Sections">
            {sections.map((s) => (
              <a key={s.href} href={s.href} onClick={go(s.href)}><span>{s.label}</span></a>
            ))}
          </nav>
        </div>

        <div className="hero-media" data-cursor="scroll" data-cursor-label="Scroll">
          <div className="hero-media-inner"><ShaderMedia visual={0} interactive viewportSized /></div>
          <div className="hero-overlay container">
            <p className="eyebrow ov">{person.field} · {person.lenses}</p>
            <p className="hero-overlay-text ov">{person.statement}</p>
          </div>
        </div>

        <p className="hero-hint">Scroll</p>
      </div>
    </section>
  )
}
