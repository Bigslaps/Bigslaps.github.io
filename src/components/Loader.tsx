import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'

export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const counter = { v: 0 }
    const num = root.current!.querySelector('.loader-num')!
    const tl = gsap.timeline({ onComplete: onDone })
    tl.from('.loader-word span', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06 })
      .to(counter, {
        v: 100, duration: 1.3, ease: 'power2.inOut',
        onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(3, '0') },
      }, 0.1)
      .to('.loader-bar i', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0.1)
      .to('.loader-word span', { yPercent: -110, duration: 0.7, ease: 'expo.in', stagger: 0.03 }, '+=0.1')
      .to('.loader-meta', { opacity: 0, duration: 0.3 }, '<')
      .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.25')
  }, { scope: root })

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="loader-word">
        {'Arnav Singhal'.split('').map((c, i) => (
          <span key={i}>{c === ' ' ? ' ' : c}</span>
        ))}
      </div>
      <div className="loader-meta">
        <span>Economics · Spatial · Fiscal</span>
        <span className="loader-num">000</span>
      </div>
      <div className="loader-bar loader-meta"><i /></div>
    </div>
  )
}
