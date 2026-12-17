import { useEffect, useRef } from 'react'
import { gsap, useGSAP, lockScroll } from '../lib/motion'
import ShaderMedia from './ShaderMedia'
import type { Project } from '../data'

export default function Drawer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const last = useRef<Project | null>(null)
  if (project) last.current = project
  const p = project ?? last.current

  useGSAP(() => {
    if (project) {
      lockScroll(true)
      gsap.timeline()
        .set(root.current, { visibility: 'visible' })
        .to('.drawer-scrim', { opacity: 1, duration: 0.5 }, 0)
        .fromTo('.drawer-panel', { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: 'expo.out' }, 0)
        .fromTo('.drawer-media-inner', { scale: 1.3 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, 0.1)
        .fromTo('.drawer-body > *', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05 }, 0.25)
      root.current?.querySelector<HTMLButtonElement>('.drawer-close')?.focus()
    } else if (last.current) {
      lockScroll(false)
      gsap.timeline()
        .to('.drawer-panel', { xPercent: 100, duration: 0.6, ease: 'expo.in' }, 0)
        .to('.drawer-scrim', { opacity: 0, duration: 0.5 }, 0.1)
        .set(root.current, { visibility: 'hidden' })
    }
  }, { scope: root, dependencies: [project] })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div ref={root} className="drawer" style={{ visibility: 'hidden' }} role="dialog" aria-modal="true" aria-label={p?.title}>
      <div className="drawer-scrim" onClick={onClose} data-cursor="close" data-cursor-label="Close" />
      <aside className="drawer-panel" data-lenis-prevent>
        <button className="drawer-close" onClick={onClose} aria-label="Close">Close <span>✕</span></button>
        {p && (
          <>
            <div className="drawer-media"><div className="drawer-media-inner"><ShaderMedia visual={p.visual} seed={p.seed} video={p.video} /></div></div>
            <div className="drawer-body">
              <p className="eyebrow">{p.category}</p>
              <h3>{p.title}</h3>
              <p className="drawer-summary">{p.summary}</p>
              <dl>
                <div><dt>Status</dt><dd>{p.status}</dd></div>
                <div><dt>{p.peopleLabel ?? 'Collaborators'}</dt><dd>{p.people}</dd></div>
                <div><dt>Institution</dt><dd>{p.org}</dd></div>
              </dl>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
