import { useState } from 'react'
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import './App.css';

function App() {
  const [seccion, setSeccion] = useState("inicio");

  return (
    <div className="app-container">
      {/* Ponemos el NavBar al inicio para que sea lo primero en cargar */}
      <NavBar setSeccion={setSeccion} />

      <main>
        {seccion === "inicio" && <Hero />}
        
        {seccion === "skills" && <section><h2>Mis Habilidades</h2></section>}
        {seccion === "proyectos" && <section><h2>Mis Proyectos</h2></section>}
      </main>
    </div>
  )
}

export default App