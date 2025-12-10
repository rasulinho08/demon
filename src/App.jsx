import { useState, useEffect } from 'react'
import './App.css'
import HeroSection from './components/HeroSection'
import AboutAuthor from './components/AboutAuthor'
import Timeline from './components/Timeline'
import Philosophy from './components/Philosophy'
import VideoSection from './components/VideoSection'
import Questions from './components/Questions'
import Gallery from './components/Gallery'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app" style={{ '--scroll': scrollY }}>
      <HeroSection />
      <AboutAuthor />
      <Timeline />
      <Philosophy />
      <VideoSection />
      <Questions />
      <Gallery />
    </div>
  )
}

export default App
