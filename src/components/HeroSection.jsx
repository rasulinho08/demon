import { useState, useEffect } from 'react'
import './HeroSection.css'

function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleStart = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={`hero ${isVisible ? 'visible' : ''}`}>
      <div className="hero-background">
        <div className="smoke-effect smoke-left"></div>
        <div className="smoke-effect smoke-right"></div>
        <div className="light-particles"></div>
      </div>
      
      <div className="hero-content">
        <div className="demon-silhouette">
          <div className="silhouette-light"></div>
          <div className="silhouette-dark"></div>
        </div>
        
        <h1 className="hero-title">
          <span className="title-word demon-word">ДЕМОН</span>
          <span className="title-subtitle">Дух изгнания</span>
        </h1>
        
        <p className="hero-quote">
          «Печальный Демон, дух изгнания,<br />
          Летал над грешною землей...»
        </p>
        
        <button className="hero-button" onClick={handleStart}>
          <span className="button-text">Начать погружение</span>
          <span className="button-glow"></span>
        </button>
      </div>
      
      <div className="mountains-backdrop"></div>
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default HeroSection
