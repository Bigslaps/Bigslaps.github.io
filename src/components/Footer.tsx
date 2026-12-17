import { useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'
import { person, affiliations } from '../data'

function Magnetic({ children, className, href, external }: { children: ReactNode; className?: string; href: string; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (!window.matchMedia('(hover: hover)').matches) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      xTo((e.clientX - (b.left + b.width / 2)) * 0.35)
      yTo((e.clientY - (b.top + b.height / 2)) * 0.35)
    }
    const leave = () => { xTo(0); yTo(0) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [])
  return <a ref={ref} href={href} className={className} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>
}

function Clock() {
  const fmt = () => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles', timeZoneName: 'short' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id) }, [])
  return <span>{t}</span>
}

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    gsap.from('.foot-big .w > span', {
      yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: '.foot-big', start: 'top 85%' },
    })
    gsap.from('.foot-links li', {
      opacity: 0, y: 20, duration: 1, ease: 'expo.out', stagger: 0.06,
      scrollTrigger: { trigger: '.foot-links', start: 'top 90%' },
    })
  }, { scope: root })

  const links = [
    { label: 'Stanford', value: person.emails.stanford, href: `mailto:${person.emails.stanford}` },
    { label: 'Personal', value: person.emails.personal, href: `mailto:${person.emails.personal}` },
    { label: 'LinkedIn', value: 'Arnav Singhal ↗', href: person.linkedin, external: true },
    { label: 'Research lab', value: 'Stanford GSB Tax Lab ↗', href: affiliations[1].href, external: true },
  ]

  return (
    <footer ref={root} className="footer" id="contact">
      <div className="container foot-inner">
        <p className="eyebrow">Contact</p>
        <div className="foot-grid">
          <h2 className="foot-big" aria-label="Let’s talk?">
            <span className="w"><span>Let’s</span></span>
            <span className="w"><span><em>talk?</em></span></span>
          </h2>
          <ul className="foot-links">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  <span className="fl-label">{l.label}</span>
                  <span className="fl-value">{l.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="foot-cta">
          <Magnetic className="cta-circle" href={`mailto:${person.emails.stanford}`}>
            <span>Say hello</span>
          </Magnetic>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} {person.name}</span>
          <span>{person.location} · <Clock /></span>
          <button onClick={() => scrollToTarget(0)}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  )
}
