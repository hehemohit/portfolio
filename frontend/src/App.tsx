import './App.css'
import godfatherImage from './assets/godfather.png'
import mohitLogo from './assets/mohitlogo.png'
import { useState, useEffect } from 'react'
import AnimatedText from './components/AnimatedText'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])


  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-container">
          <div className="loading-logo">
            <div className="film-reel">
              <div className="reel-center"></div>
              <div className="reel-holes">
                <div className="hole"></div>
                <div className="hole"></div>
                <div className="hole"></div>
                <div className="hole"></div>
                <div className="hole"></div>
                <div className="hole"></div>
              </div>
            </div>
          </div>
          <div className="loading-text">
            <h1 className="loading-title">MOHIT JANGID</h1>
            <p className="loading-subtitle">CINEMA CLASSIC</p>
          </div>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <nav className="retro-navbar">
        <div className="nav-brand">
          <h1>Mohit Jangid</h1>
          <span className="nav-subtitle">CINEMA CLASSIC</span>
        </div>
      </nav>
      
      <section id="home" className="home-section">
        <img 
          src={godfatherImage} 
          alt="The Godfather Movie Poster" 
          className="centered-image"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          onSelectStart={(e) => e.preventDefault()}
        />
        <div className="logo-overlay">
          <img 
            src={mohitLogo} 
            alt="Mohit Jangid Logo" 
            className="mohit-logo"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            onSelectStart={(e) => e.preventDefault()}
          />
        </div>
            <div className="section-nav-buttons">
              <button 
                className="section-nav-btn" 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                ABOUT
              </button>
              <button 
                className="section-nav-btn" 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                PROJECTS
              </button>
              <button 
                className="section-nav-btn" 
                onClick={() => document.getElementById('funtime')?.scrollIntoView({ behavior: 'smooth' })}
              >
                FUNTIME
              </button>
            </div>
            <AnimatedText />
          </section>

      <section id="about" className="content-section">
        <div className="section-content">
          <h2 className="section-title">ABOUT</h2>
          <div className="section-text">
            <p>Welcome to my cinematic world. I'm Mohit Jangid, a passionate creator who brings stories to life through the lens of classic cinema.</p>
            <p>Drawing inspiration from timeless masterpieces like The Godfather, I craft experiences that blend the golden age of filmmaking with modern innovation.</p>
            <p>Every project is a tribute to the art of storytelling, where every frame tells a story and every moment is crafted with precision.</p>
          </div>
        </div>
      </section>

      <section id="projects" className="content-section">
        <div className="section-content">
          <h2 className="section-title">PROJECTS</h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3>Cinematic Portfolio</h3>
              <p>A collection of visual stories inspired by classic cinema, featuring dramatic lighting and compelling narratives.</p>
            </div>
            <div className="project-card">
              <h3>Film Noir Collection</h3>
              <p>Dark, atmospheric pieces that capture the essence of classic film noir with modern sensibilities.</p>
            </div>
            <div className="project-card">
              <h3>Golden Age Revival</h3>
              <p>Contemporary works that pay homage to the golden age of Hollywood with a fresh perspective.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="funtime" className="content-section">
        <div className="section-content">
          <h2 className="section-title">FUNTIME</h2>
          <div className="section-text">
            <p>When I'm not creating cinematic masterpieces, you'll find me exploring the world of classic films, discovering hidden gems, and sharing my passion for storytelling.</p>
            <p>From analyzing the cinematography of Kubrick to discussing the narrative techniques of Coppola, every moment is an opportunity to learn and grow.</p>
            <p>Join me on this journey through the art of cinema, where every frame is a work of art and every story is worth telling.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
