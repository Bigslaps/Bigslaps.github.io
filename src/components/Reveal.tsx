import { Fragment, useRef, type ElementType, type ReactNode } from 'react'
import { gsap, useGSAP } from '../lib/motion'

/** Words fade from dim to bright as they scroll through the viewport. */
export function ScrubWords({ text, as: Tag = 'p', className }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(() => {
    gsap.fromTo(ref.current!.querySelectorAll('.sw'), { opacity: 0.14 }, {
      opacity: 1, stagger: 0.05, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: true },
    })
  }, { scope: ref })
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="sw" aria-hidden="true">{w}{' '}</span>
      ))}
    </Tag>
  )
}

/** Lines/words slide up from a mask when they enter the viewport. */
export function MaskText({ text, as: Tag = 'h2', className, delay = 0 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(() => {
    gsap.from(ref.current!.querySelectorAll('.mw > span'), {
      yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.04, delay,
      scrollTrigger: { trigger: ref.current, start: 'top 88%' },
    })
  }, { scope: ref })
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}><span className="mw" aria-hidden="true"><span>{w}</span></span>{' '}</Fragment>
      ))}
    </Tag>
  )
}

/** Generic fade-up on enter. */
export function FadeUp({ children, className, y = 40, delay = 0 }: { children: ReactNode; className?: string; y?: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.from(ref.current, {
      y, opacity: 0, duration: 1.3, ease: 'expo.out', delay,
      scrollTrigger: { trigger: ref.current, start: 'top 90%' },
    })
  })
  return <div ref={ref} className={className}>{children}</div>
}
