import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import AboutModal from './components/AboutModal.jsx'

export default function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col px-4 py-4 sm:px-6 sm:py-5">
      <Header onOpenAbout={() => setIsAboutOpen(true)} />
      <Hero externalPaused={isAboutOpen} />

      {isAboutOpen && <AboutModal onClose={() => setIsAboutOpen(false)} />}
    </div>
  )
}
