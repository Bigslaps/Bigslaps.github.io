import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { ScrubWords, MaskText, FadeUp } from './Reveal'
import { about, projects, tracks, conferences, media, course, type Project, type Category } from '../data'

/* ---------- About: intro and research agenda in one section ---------- */
export function About({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section className="section about" id="about">
      <div className="container split">
        <div className="sticky-head"><MaskText className="display-md" text="About" /></div>
        <div>
          <ScrubWords className="lead" text={about[0]} />
          <FadeUp className="about-second"><p>{about[1]}</p></FadeUp>
        </div>
      </div>
      <Focus onOpen={onOpen} />
    </section>
  )
}

/* ---------- Focus: two lenses on economics ---------- */
function Focus({ onOpen }: { onOpen: (p: Project) => void }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.from('.track', { opacity: 0, y: 40, duration: 1.2, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.tracks', start: 'top 80%' } })
    gsap.fromTo('.tracks-join i', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.tracks', start: 'top 75%', end: 'top 35%', scrub: true } })
  }, { scope: root })

  return (
    <div ref={root} className="about-block focus" id="focus">
      <div className="container">
        <div className="split head">
          <p className="eyebrow">Agenda</p>
          <div>
            <MaskText className="display-md" text="Research agenda." />
            <ScrubWords className="lead" text="One question connects my work: how public decisions about infrastructure and taxation shape the economic geography of communities. I study it through public economics and urban and spatial economics." />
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
    </div>
  )
}

/* ---------- Research: bigslaps three columns, Metalab-style reveals ---------- */
const groups: { cat: Category; label: string }[] = [
  { cat: 'Working paper', label: 'Working Papers' },
  { cat: 'Assistantship', label: 'Research Assistance' },
  { cat: 'Policy work', label: 'Policy & Applied Research' },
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
          <FadeUp><p className="muted arch-sub">Public finance, local taxation, fiscal risk, and urban and spatial economics.</p></FadeUp>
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
        <div className="sticky-head"><MaskText className="display-md" text="Conferences & Media" /></div>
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
          {media.map((m) => (
            <FadeUp key={m.url} className="row-group">
              <p className="ruby-label">Media releases · {m.outlet}</p>
              <h3>
                <a className="media-link" href={m.url} target="_blank" rel="noreferrer" data-cursor="open" data-cursor-label="Open">
                  {m.title} <span className="arrow" aria-hidden="true">↗</span>
                </a>
              </h3>
              <p className="muted">{m.when}</p>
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
