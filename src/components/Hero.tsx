import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../lib/motion'
import ShaderMedia from './ShaderMedia'
import { person, affiliations } from '../data'

/**
 * Header: the profile block (lenses, name, role, statement, contact) beside a
 * portrait panel that grows to fill the screen on scroll, Metalab-style.
 */
export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!ready) return
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.hero-name .w > span', { yPercent: 115, duration: 1.4, stagger: 0.07 }, 0.1)
      .from('.hero-profile .fx', { opacity: 0, y: 18, duration: 1.1, stagger: 0.08 }, 0.3)
      .from('.hero-media', { yPercent: 35, opacity: 0, duration: 1.7 }, 0.2)
      .from('.hero-media-inner', { scale: 1.45, duration: 2.2 }, 0.2)
      .from('.hero-corner', { opacity: 0, duration: 1 }, 0.9)
  }, { scope: root, dependencies: [ready] })

  useGSAP(() => {
    const slot = root.current!.querySelector<HTMLElement>('.hero-slot')!
    const pin = root.current!.querySelector<HTMLElement>('.hero-pin')!
    const rect = () => {
      const a = slot.getBoundingClientRect(), b = pin.getBoundingClientRect()
      const top = a.top - b.top
      return { left: a.left - b.left, top, width: a.width, height: a.height }
    }
    gsap.set('.hero-media', rect())

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: '+=140%', scrub: 1,
        pin, anticipatePin: 1, invalidateOnRefresh: true,
        onRefreshInit: () => { gsap.set('.hero-media', rect()) },
      },
    })
    tl.fromTo('.hero-media',
      { left: () => rect().left, top: () => rect().top, width: () => rect().width, height: () => rect().height, borderRadius: 14 },
      { left: 0, top: 0, width: () => pin.clientWidth, height: () => pin.clientHeight, borderRadius: 0, ease: 'power2.inOut', duration: 1 }, 0)
      .to('.hero-head', { yPercent: -40, opacity: 0, ease: 'power2.in', duration: 0.45 }, 0)
      .to('.hero-corner', { opacity: 0, duration: 0.2 }, 0)
      .fromTo('.hero-scrim', { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'none' }, 0.6)
      .fromTo('.hero-overlay .ov', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.3, ease: 'power3.out' }, 0.66)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, { scope: root })

  return (
    <section ref={root} className="hero" id="top">
      <div className="hero-pin">
        <div className="hero-stack container">
          <div className="hero-head hero-profile">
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
            <p className="hero-links-row fx">
              <a href={`mailto:${person.emails.stanford}`} className="ruby">{person.emails.stanford}</a>
              <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </p>
          </div>
          <div className="hero-slot" aria-hidden="true" />
        </div>

        <div className="hero-media" data-cursor="scroll" data-cursor-label="Scroll">
          <div className="hero-media-inner"><ShaderMedia visual={0} interactive viewportSized /></div>
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-overlay container">
            <p className="eyebrow ov">{person.field} · {person.lenses}</p>
            <p className="hero-overlay-text ov">{person.statement}</p>
            <p className="hero-reach ov">
              <a href={`mailto:${person.emails.stanford}`}>{person.emails.stanford}</a>
              <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </p>
          </div>
        </div>

        <p className="hero-corner hero-corner-l">Scroll to explore</p>
        <p className="hero-corner hero-corner-r">{person.location}</p>
      </div>
    </section>
  )
}
