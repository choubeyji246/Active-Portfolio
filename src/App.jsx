import Navbar    from './components/Navbar'
import Hero      from './sections/Hero'
import Marquee   from './sections/Marquee'
import About     from './sections/About'
import Skills    from './sections/Skills'
import Experience from './sections/Experience'
import Projects  from './sections/Projects'
import Services  from './sections/Services'
import Contact   from './sections/Contact'
import Footer    from './sections/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
