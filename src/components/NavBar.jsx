import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoSrc from '../assets/logo.svg';
import hamburgerIcon from '../assets/icon-hamburger.svg';
import closeIcon from '../assets/icon-close.svg';
import '../css/NavBar.css';

function NavBar() {
  const [isOpen, setIsOpen] = useState(false); // Estado para abrir/cerrar el menú en móviles

  const handleNavigate = () => {
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <nav className="nav-container">
        <span className="logo">
          <img src={logoSrc} alt="Logo-blog" />
        </span>

        {/* Botón hamburguesa para móviles */}
        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          <img src={isOpen ? closeIcon : hamburgerIcon} alt="" />
        </button>

        {/* Contenedor de enlaces y botones adaptado */}
        <div className={`nav-menu-wrapper ${isOpen ? 'active' : ''}`}>
          <div className="items">
            <Link to="/product" onClick={handleNavigate}>Product</Link>
            <Link to="/company" onClick={handleNavigate}>Company</Link>
            <Link to="/connect" onClick={handleNavigate}>Connect</Link>
          </div>
          <div className="btns-co">
            <Link className="btn-login" to="/login" onClick={handleNavigate}>Login</Link>
            <Link className="btn-signUp" to="/signup" onClick={handleNavigate}>Sign Up</Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
