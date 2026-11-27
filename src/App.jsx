import useTheme from './hooks/useTheme'
import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/effects/ScrollProgress'
import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import About from './sections/About'
import Metrics from './sections/Metrics'
import Services from './sections/Services'
import Skills from './sections/Skills'
import NewChapter from './sections/NewChapter'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import Certifications from './sections/Certifications'
import Education from './sections/Education'
import Contact from './sections/Contact'

export default function App() {
  const { theme, toggle } = useTheme()
  useSmoothScroll()

  return (
    <>
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Metrics />
        <Services />
        <Skills />
        <NewChapter />
        <Experience />
        <Projects />
        <Journey />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
