
import React from 'react';
// Solamente recibimos el prop ({ setSeccion })
const NavBar = ({ setSeccion }) => {
  return (
    <nav className="navbar">
      <div className="logo">DTC</div>
      <ul className="nav-links">
        <li onClick={() => setSeccion("inicio")}>Inicio</li>
        <li onClick={() => setSeccion("skills")}>Skills</li>
        <li onClick={() => setSeccion("proyectos")}>Proyectos</li>
      </ul>
      <div className="nav-socials">
        {/* iconos de redes sociales */}
        {/* <button className="btn-connect-nav">Conectar</button> */}
      </div>
    </nav>
  );
};

export default NavBar;