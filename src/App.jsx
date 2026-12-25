import { useState } from 'react'
import { getPosterDetail } from './data/posters.js'
import Header from './components/layout/Header.jsx'
import Hero from './components/sections/Hero.jsx'
import AboutModal from './components/modals/AboutModal.jsx'
import ProjectsModal from './components/modals/ProjectsModal.jsx'
import PosterDetailModal from './components/modals/PosterDetailModal.jsx'

export default function App() {
  const [isIntroComplete, setIsIntroComplete] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isProjectsOpen, setIsProjectsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(null)

  const selectedDetail = selectedIndex !== null ? getPosterDetail(selectedIndex) : null
  const isRingPaused = isAboutOpen || isProjectsOpen || selectedIndex !== null

  const closeAll = () => {
    setIsAboutOpen(false)
    setIsProjectsOpen(false)
    setSelectedIndex(null)
  }

  return (
    <div className="h-dvh min-h-[540px] w-full bg-black text-white flex flex-col px-4 py-4 sm:px-6 sm:py-5 overflow-hidden">
      <Header
        isDisabled={!isIntroComplete}
        onGoHome={closeAll}
        onOpenAbout={() => {
          if (!isIntroComplete) return
          setIsProjectsOpen(false)
          setSelectedIndex(null)
          setIsAboutOpen(true)
        }}
        onOpenProjects={() => {
          if (!isIntroComplete) return
          setIsAboutOpen(false)
          setSelectedIndex(null)
          setIsProjectsOpen(true)
        }}
      />
      <Hero
        onSelectPoster={(idx) => setSelectedIndex(idx)}
        onIntroComplete={() => setIsIntroComplete(true)}
        isPaused={isRingPaused}
        isDisabled={!isIntroComplete}
      />

      {isAboutOpen && <AboutModal onClose={() => setIsAboutOpen(false)} />}

      {isProjectsOpen && (
        <ProjectsModal
          onClose={() => setIsProjectsOpen(false)}
          onSelectProject={(idx) => setSelectedIndex(idx)}
          isDetailOpen={selectedIndex !== null}
        />
      )}

      {selectedDetail && (
        <PosterDetailModal
          detail={selectedDetail}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </div>
  )
}
