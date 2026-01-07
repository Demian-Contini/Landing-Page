import React from 'react';
import fotoPerfil from '../assets/fotoperfil.png';

const Hero = () => {
  return (
    <section className="hero"> 
      <div className="hero-content">
        {/* Etiqueta Estatus */}
        <span className="welcome-tag">Open to Work</span>
        
        <h1>
          Demian Contini <br /> 
          <span className="subtitle">IT Support | React.js • JavaScript</span>
        </h1>

        <p>
          Especialista en soporte técnico y desarrollador Full Stack en formación. 
          Enfocado en crear interfaces modernas con React y soluciones eficientes.
        </p>

        <button className="btn-connect-hero">
          Conectar <span className="arrow">→</span>
        </button>
      </div>

      <div className="hero-image">
      <img src={fotoPerfil} alt="Foto de Perfil" />
      </div>
    </section>
  );
};

export default Hero;