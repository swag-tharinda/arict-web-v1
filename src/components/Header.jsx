import { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header container reveal">
      <div className="logo-container">
        <div className="logo-icon"></div>
        <span className="logo-text">WizardZ</span>
      </div>
      
      <nav className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
        <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About us</a>
        <a href="#services" className="nav-link" onClick={() => setIsMenuOpen(false)}>Services</a>
        <a href="#cases" className="nav-link" onClick={() => setIsMenuOpen(false)}>Use Cases</a>
        <a href="#pricing" className="nav-link" onClick={() => setIsMenuOpen(false)}>Pricing</a>
        <a href="#blog" className="nav-link" onClick={() => setIsMenuOpen(false)}>Blog</a>
        <button className="btn btn-secondary nav-btn mobile-only">Request a quote</button>
      </nav>
      
      <div className="header-actions">
        <button className="btn btn-secondary nav-btn desktop-only">Request a quote</button>
        <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
