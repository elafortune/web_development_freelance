import { useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import Projects from './pages/Projects'
import Services from './pages/Services'
import Contact from './pages/Contact'

function App() {
  // Postes cochés dans les prestations, repris dans la demande de consultation
  const [selected, setSelected] = useState([])
  const toggleService = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))

  return (
    <LanguageProvider>
      <Navigation />
      <main>
        <Projects />
        <Services selected={selected} onToggle={toggleService} />
        <Contact selected={selected} onToggle={toggleService} />
      </main>
      <Footer />
    </LanguageProvider>
  )
}

export default App
