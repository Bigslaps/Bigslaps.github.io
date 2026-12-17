import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'

/**
 * Custom cursor: a small dot that follows instantly and a ring that trails.
 * Elements can set data-cursor="view|play|scroll|open|drag" to morph the ring
 * into a labelled disc. Links and buttons get a hover state automatically.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')

    const d = dot.current!, r = ring.current!, l = label.current!
    const dx = gsap.quickTo(d, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.55, ease: 'power3' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.55, ease: 'power3' })

    let state = ''
    const setState = (next: string, text = '') => {
      if (next === state) return
      state = next
      r.dataset.state = next
      d.dataset.state = next
      l.textContent = text
    }

    let px = -100, py = -100
    const evaluate = (target: Element | null) => {
      const el = target?.closest?.('[data-cursor], a, button, [role="button"], input, textarea')
      if (!el) return setState('')
      const c = (el as HTMLElement).dataset.cursor
      if (c) return setState('media', (el as HTMLElement).dataset.cursorLabel || c)
      if (el.matches('input, textarea')) return setState('text')
      setState('link')
    }
    const onMove = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY
      dx(px); dy(py); rx(px); ry(py)
      d.style.opacity = '1'; r.style.opacity = '1'
      evaluate(e.target as Element)
    }
    // Content moves under a still mouse while scrolling, so re-check what is beneath it.
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => { ticking = false; evaluate(document.elementFromPoint(px, py)) })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    const onLeave = () => { d.style.opacity = '0'; r.style.opacity = '0' }
    const onDown = () => r.classList.add('is-down')
    const onUp = () => r.classList.remove('is-down')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} className="cursor-label" />
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
