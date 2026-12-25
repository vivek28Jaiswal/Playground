import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'

export default function App() {
  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col px-4 py-4 sm:px-6 sm:py-5">
      <Header />
      <Hero />
    </div>
  )
}
