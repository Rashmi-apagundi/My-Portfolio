import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Achievements from '@/components/Achievements'
import Connect from '@/components/Connect'

export default function Home() {
  return (
    <div className="bg-canvas min-h-screen">
      <Navbar />

      {/* Main content — offset by navbar height */}
      <main className="pt-20">
        
        <div id="home">
          <Hero />
        </div>

        <div id="education">
          <About />
        </div>

        <div id="skills">
          <Skills />
        </div>

        <div id="projects">
          <Projects />
        </div>

        <div id="achievements">
          <Achievements />
        </div>

        <div id="contact">
          <Connect />
        </div>
        
      </main>
    </div>
  )
}
