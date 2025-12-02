import React from "react";
import "../styles/Header.css";

const Header = () => {
  return (
    <header>
      <h1>Proyecto</h1>
      <nav>
        <ul>
          <li><a href="#hero">Inicio</a></li>
          <li><a href="#features">Características</a></li>
          <li><a href="#footer">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
