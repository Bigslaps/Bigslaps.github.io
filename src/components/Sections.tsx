import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { ScrubWords, MaskText, FadeUp } from './Reveal'
import { about, projects, tracks, path, conferences, course, type Project, type Category } from '../data'

/* ---------- About ---------- */
export function About() {
  return (
    <section className="section about" id="about">
      <div className="container split">
        <div className="sticky-head"><MaskText className="display-md" text="About" /></div>
        <div>
          <ScrubWords className="lead" text={about[0]} />
          <FadeUp className="about-second"><p>{about[1]}</p></FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ---------- Focus: two lenses on economics ---------- */
export function Focus({ onOpen }: { onOpen: (p: Project) => void }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    gsap.from('.track', { opacity: 0, y: 40, duration: 1.2, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.tracks', start: 'top 80%' } })
    gsap.fromTo('.tracks-join i', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.tracks', start: 'top 75%', end: 'top 35%', scrub: true } })
  }, { scope: root })

  return (
    <section ref={root} className="section focus" id="focus">
      <div className="container">
        <div className="split head">
          <p className="eyebrow">Focus</p>
          <div>
            <MaskText className="display-md" text="Economics, through two lenses." />
            <ScrubWords className="lead" text="One question runs through all of it: how public decisions about infrastructure and money shape communities. I approach it spatially and fiscally." />
          </div>
        </div>
        <div className="tracks">
          {tracks.map((t) => (
            <article key={t.id} className={`track track-${t.id}`}>
              <div className="track-top">
                <span className="track-num">{t.num}</span>
                <span className="ruby-label">{t.kicker}</span>
              </div>
              <h3>{t.title}</h3>
              <p className="track-body">{t.body}</p>
              <ul className="track-methods">{t.methods.map((m) => <li key={m}>{m}</li>)}</ul>
              <ul className="track-projects">
                {projects.filter((p) => p.track === t.id).map((p) => (
                  <li key={p.id}>
                    <button onClick={() => onOpen(p)} data-cursor="open" data-cursor-label="Open">
                      <span>{p.title}</span><span className="arrow" aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <div className="tracks-join" aria-hidden="true"><i /><span>Economics</span></div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Path: progression tree drawn on scroll ---------- */
export function Path() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: q('.tree')[0], start: 'top 75%', end: 'bottom 70%', scrub: 0.6 },
    })
    tl.from(q('.t-root'), { opacity: 0, scale: 0.8, duration: 0.4 })
      .fromTo(q('.t-split path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 })
      .from(q('.t-head'), { opacity: 0, y: 10, duration: 0.3 }, '-=0.1')
    const steps = q('.t-branch')[0].querySelectorAll('.t-step').length
    for (let i = 0; i < steps; i++) {
      tl.fromTo(q(`.t-branch .t-line:nth-of-type(${i + 1})`), { scaleY: 0 }, { scaleY: 1, duration: 0.25 })
        .from(q(`.t-branch .t-step:nth-of-type(${i + 1})`), { opacity: 0, y: 12, duration: 0.3 })
    }
    tl.fromTo(q('.t-merge path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 })
    q('.t-trunk > *').forEach((el: Element) => {
      tl.from(el, el.classList.contains('t-line') ? { scaleY: 0, duration: 0.25 } : { opacity: 0, scale: 0.92, duration: 0.35 })
    })
  }, { scope: root })

  return (
    <section ref={root} className="section path" id="path">
      <div className="container">
        <div className="split head">
          <p className="eyebrow">Path</p>
          <div>
            <MaskText className="display-md" text="How I got here." />
            <p className="muted path-sub">Two interests that started in the same place, grew apart, and met again in economics.</p>
          </div>
        </div>

        <div className="tree">
          <div className="t-node t-root">{path.root}</div>
          <svg className="t-split" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 V20 M50 20 H25 V40 M50 20 H75 V40" pathLength={1} />
          </svg>
          <div className="t-branches">
            {path.branches.map((b) => (
              <div key={b.label} className="t-branch">
                <p className="t-head ruby-label">{b.label}</p>
                {b.steps.map((s) => (
                  <Fragment key={s}>
                    <i className="t-line" />
                    <div className="t-step t-node">{s}</div>
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
          <svg className="t-merge" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M25 0 V20 H50 M75 0 V20 H50 M50 20 V40" pathLength={1} />
          </svg>
          <div className="t-trunk">
            {path.trunk.map((s, i) => (
              <Fragment key={s}>
                {i > 0 && <i className="t-line" />}
                <div className={`t-node t-big ${i === path.trunk.length - 1 ? 't-final' : ''}`}>{s}</div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Research: bigslaps three columns, Metalab-style reveals ---------- */
const groups: { cat: Category; label: string }[] = [
  { cat: 'Working paper', label: 'Working Papers' },
  { cat: 'Assistantship', label: 'Paper Assistantships' },
  { cat: 'Policy work', label: 'Other Research' },
]

export function Research({ onOpen }: { onOpen: (p: Project) => void }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    gsap.fromTo('.arch-col', { '--rule': 0 }, {
      '--rule': 1, duration: 1.4, ease: 'expo.inOut', stagger: 0.12,
      scrollTrigger: { trigger: '.arch-cols', start: 'top 85%' },
    })
    gsap.from('.arch-col h3 .mw > span', {
      yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.04, delay: 0.2,
      scrollTrigger: { trigger: '.arch-cols', start: 'top 85%' },
    })
    gsap.from('.arch-col li', {
      y: 28, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, delay: 0.35,
      scrollTrigger: { trigger: '.arch-cols', start: 'top 85%' },
    })
    // Gentle parallax between columns, like Metalab's staggered scroll
    gsap.utils.toArray<HTMLElement>('.arch-col').forEach((col, i) => {
      gsap.fromTo(col, { y: i * 40 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.arch-cols', start: 'top bottom', end: 'center center', scrub: true } })
    })
  }, { scope: root })

  return (
    <section ref={root} className="section research" id="research">
      <div className="container">
        <div className="arch-head">
          <MaskText className="display-lg" text="Research" />
          <FadeUp><p className="muted arch-sub">Public finance, urban economics, local taxation, and spatial analysis.</p></FadeUp>
        </div>
        <div className="arch-cols">
          {groups.map((g) => (
            <div key={g.cat} className="arch-col">
              <h3 aria-label={g.label}>
                {g.label.split(' ').map((w, i) => (
                  <Fragment key={i}><span className="mw" aria-hidden="true"><span>{w}</span></span>{' '}</Fragment>
                ))}
              </h3>
              <ul>
                {projects.filter((p) => p.category === g.cat).map((p) => (
                  <li key={p.id}>
                    <button onClick={() => onOpen(p)} data-cursor="open" data-cursor-label="Open">
                      <span className="arch-title">{p.title}</span>
                      <span className="arch-org">{p.org}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <FadeUp><p className="arch-hint">Select a project to explore the work.</p></FadeUp>
      </div>
    </section>
  )
}

/* ---------- Conferences (bigslaps rows) ---------- */
export function Conferences() {
  const [main, ...rest] = conferences
  return (
    <section className="section page" id="conferences">
      <div className="container split">
        <div className="sticky-head"><MaskText className="display-md" text="Conferences" /></div>
        <div className="rows">
          <FadeUp className="row-group">
            <p className="ruby-label">Conferences attended</p>
            <h3>{main.title}</h3>
            <p className="muted">{main.where}</p>
            <p className="muted">{main.when}</p>
          </FadeUp>
          {rest.map((c) => (
            <FadeUp key={c.title} className="row-group">
              <p className="ruby-label">Other meetings</p>
              <h3>{c.title}</h3>
              <p className="muted">{c.where}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Courses (bigslaps rows) ---------- */
export function Courses() {
  return (
    <section className="section page" id="courses">
      <div className="container split">
        <div className="sticky-head"><MaskText className="display-md" text="Courses" /></div>
        <div className="rows">
          <FadeUp className="row-group">
            <p className="ruby-label">{course.org}</p>
            <h3>{course.title}</h3>
            <p className="muted">{course.body}</p>
          </FadeUp>
          {course.modules.map((m) => (
            <FadeUp key={m.title} className="row-group">
              <h3 className="sm">{m.title}</h3>
              <p className="muted">{m.body}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
