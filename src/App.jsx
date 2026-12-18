import { useEffect, useState } from 'react'
import Preloader from './components/Preloader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Projects from './components/Projects.jsx'
import LatestPosts from './components/LatestPosts.jsx'
import About, { ContactCTA, Footer } from './components/AboutFooter.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import { lockScroll, useFinePointer, useSmoothScroll, scrollToHash } from './lib/hooks.js'

export default function App() {
  const [booting, setBooting] = useState(true)
  const [ready, setReady] = useState(false)
  const fine = useFinePointer()
  useSmoothScroll({ enabled: !booting })

  useEffect(() => {
    lockScroll(booting)
  }, [booting])

  // deep links: #projects etc. should land after the loader lifts
  useEffect(() => {
    if (booting) return
    if (window.location.hash.length > 1) {
      const t = setTimeout(() => scrollToHash(window.location.hash), 120)
      return () => clearTimeout(t)
    }
  }, [booting])

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <CustomCursor enabled={fine} />
      {booting && (
        <Preloader
          onDone={() => {
            setBooting(false)
            setReady(true)
          }}
        />
      )}
      <Navbar />
      <main>
        <Hero ready={ready || !booting} />
        <Marquee />
        <Projects />
        <LatestPosts />
        <About />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
