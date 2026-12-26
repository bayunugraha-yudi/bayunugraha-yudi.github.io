import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { profile, navLinks, aboutParagraphs, stats, focusAreas, domains, skills, projects, contacts } from './data/portofolio.js'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar initials={profile.initials} links={navLinks} />
      <main>
        <Hero profile={profile} />
        <About paragraphs={aboutParagraphs} stats={stats} focusAreas={focusAreas} domains={domains} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact contacts={contacts} />
      </main>
      <Footer name={profile.name} />
    </div>
  )
}
