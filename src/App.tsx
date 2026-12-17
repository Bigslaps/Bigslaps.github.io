import { useCallback, useEffect, useState } from 'react'
import { initLenis, reducedMotion, ScrollTrigger } from './lib/motion'
import type { Project } from './data'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Focus, Path, Research, Conferences, Courses } from './components/Sections'
import Footer from './components/Footer'
import Drawer from './components/Drawer'

export default function App() {
  const [loading, setLoading] = useState(!reducedMotion)
  const [ready, setReady] = useState(reducedMotion)
  const [active, setActive] = useState<Project | null>(null)

  useEffect(() => {
    initLenis()
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  const finish = useCallback(() => { setLoading(false); setReady(true) }, [])
  const close = useCallback(() => setActive(null), [])

  return (
    <>
      <a className="skip" href="#research">Skip to research</a>
      <Cursor />
      {loading && <Loader onDone={finish} />}
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Focus onOpen={setActive} />
        <Research onOpen={setActive} />
        <Conferences />
        <Courses />
        <About />
        <Path />
      </main>
      <Footer />
      <Drawer project={active} onClose={close} />
    </>
  )
}
