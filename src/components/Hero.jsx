
import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="welcome-tag">Bienvenido a mi Portafolio!!</span>
        <h1>Demian Contini <br /> IT Support | React.js • JavaScript | Full Stack en formación</h1>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>
        <button className="btn-connect-hero">
          Conectar <span className="arrow">→</span>
        </button>
      </div>
      <div className="hero-image">
        <img src="../src/assets/Sapo.png" alt="Sapo" />
      </div>
    </section>
  );
};

export default Hero;