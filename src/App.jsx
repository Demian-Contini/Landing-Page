import React from 'react'
import './App.css'

function App() {
  return (
    /* Este es el contenedor PADRE único */
    <section className="hero">
      
      <div className="hero-text">
        <h5>Frontend Developer</h5>
        <h1>Demian Tomas Contini</h1>
        <p>Acá Iniciaremos este proyecto!</p>
      </div>

      <div className="hero-img">
        <img src="src/assets/Sapo.png" alt="DTC" />
      </div>

    </section>
  )
}

export default App