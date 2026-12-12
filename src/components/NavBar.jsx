import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoSrc from '../assets/logo.svg';
import hamburgerIcon from '../assets/icon-hamburger.svg';
import closeIcon from '../assets/icon-close.svg';
import '../css/NavBar.css';

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = () => {
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen((open) => !open);
  };

  return (
    <nav className="nav-container" aria-label="Primary navigation">
        <Link className="logo" to="/" onClick={handleNavigate} aria-label="Blogr home">
          <img src={logoSrc} alt="Blogr logo" />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          <img src={isOpen ? closeIcon : hamburgerIcon} alt="" />
        </button>

        <div
          className={`nav-menu-wrapper ${isOpen ? 'active' : ''}`}
          id="primary-navigation"
        >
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
  );
}

export default NavBar;
