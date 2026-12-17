import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, scrollToTarget, lockScroll } from '../lib/motion'
import { person } from '../data'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Focus', href: '#focus' },
  { label: 'Research', href: '#research' },
  { label: 'Conferences', href: '#conferences' },
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [hidden, setHidden] = useState(false)

  // Intro
  useGSAP(() => {
    if (!ready) return
    gsap.fromTo(bar.current, { yPercent: -150, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.5 })
  }, { dependencies: [ready] })

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 400)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu timeline
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .set(menu.current, { visibility: 'visible' })
      .fromTo(menu.current, { clipPath: 'inset(0 0 100% 0 round 24px)' }, { clipPath: 'inset(0 0 0% 0 round 0px)', duration: 0.9, ease: 'expo.inOut' })
      .from('.menu-link span', { yPercent: 120, rotate: 4, duration: 1, ease: 'expo.out', stagger: 0.05 }, '-=0.45')
      .from('.menu-foot > *', { opacity: 0, y: 16, duration: 0.6, ease: 'power3.out', stagger: 0.06 }, '-=0.8')
  }, { scope: menu })

  useEffect(() => {
    if (!tl.current) return
    if (open) { tl.current.timeScale(1).play(); lockScroll(true) }
    else { tl.current.timeScale(1.6).reverse(); lockScroll(false) }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToTarget(href === '#top' ? 0 : href), open ? 450 : 0)
  }

  return (
    <>
      <header ref={bar} className={`nav ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`} style={{ opacity: 0 }}>
        <button className="nav-pill nav-menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu">
          <span className="nav-menu-text" data-alt={open ? 'Menu' : 'Close'}>{open ? 'Close' : 'Menu'}</span>
        </button>
        <a href="#top" className="nav-logo" onClick={go('#top')}>{person.name}</a>
        <a className="nav-pill nav-icon" href={`mailto:${person.emails.stanford}`} aria-label="Email Arnav">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
        </a>
      </header>

      <div ref={menu} id="menu" className="menu" style={{ visibility: 'hidden' }} aria-hidden={!open}>
        <nav className="menu-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="menu-link" onClick={go(l.href)} tabIndex={open ? 0 : -1}>
              <span>{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${person.emails.stanford}`} tabIndex={open ? 0 : -1}>{person.emails.stanford}</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>LinkedIn ↗</a>
          <span>{person.location}</span>
        </div>
      </div>
    </>
  )
}
