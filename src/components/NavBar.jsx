import React, { useState } from 'react';
import logoImg from '../assets/LogoDTC3.png';

const NavBar = ({ setSeccion }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      
      <div className="logo" onClick={() => {setSeccion("inicio"); setIsOpen(false);}}>
        <img src={logoImg} alt="Logo DTC" className="nav-logo-img" />
      </div>

 
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li onClick={() => { setSeccion("inicio"); setIsOpen(false); }}>Inicio</li>
        <li onClick={() => { setSeccion("skills"); setIsOpen(false); }}>Skills</li>
        <li onClick={() => { setSeccion("proyectos"); setIsOpen(false); }}>Proyectos</li>
      </ul>

     
      <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
};

export default NavBar;
