import { useState } from 'react'
import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Resume } from './components/Resume'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import type { SectionId } from './sections'

function App() {
  const [section, setSection] = useState<SectionId>('home')

  return (
    <div className="app">
      <Navbar active={section} onNavigate={setSection} />
      <main>
        {section === 'home' && <Hero onNavigate={setSection} />}
        {section === 'about' && <About />}
        {section === 'skills' && <Skills />}
        {section === 'projects' && <Projects />}
        {section === 'experience' && <Experience />}
        {section === 'resume' && <Resume />}
        {section === 'contact' && <Contact />}
      </main>
      <Footer />
    </div>
  )
}

export default App
