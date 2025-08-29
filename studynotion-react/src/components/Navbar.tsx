import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import '../styles/Navbar.css';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleCatalog = () => {
    setIsCatalogOpen(!isCatalogOpen);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <div className="logo-icon">
          <FontAwesomeIcon icon={faGraduationCap} />
        </div>
        <div className="logo-text">
          <span>StudyNotion</span>
          <span>Learn. Grow. Succeed.</span>
        </div>
      </Link>

      <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <li><Link to="/" className="active">Home</Link></li>
        <li className="catalog-dropdown-container">
          <a href="#" className="catalog-link" onClick={toggleCatalog}>
            Catalog
          </a>
          <div className={`catalog-dropdown ${isCatalogOpen ? 'active' : ''}`}>
            <Link to="/catalog/python">Python</Link>
            <Link to="/catalog/web-dev">Web Development</Link>
            <Link to="/catalog/android-dev">Android Development</Link>
            <Link to="/catalog/blockchain">Blockchain</Link>
            <Link to="/catalog/ai">Artificial Intelligence</Link>
            <Link to="/catalog/devops">DevOps</Link>
          </div>
        </li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>

      <div className="auth-buttons">
        <Link to="/login" className="login-btn">Log in</Link>
        <Link to="/signup" className="signup-btn">Sign up</Link>
      </div>

      <div className="burger" onClick={toggleMenu}>
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
      </div>
    </nav>
  );
};

export default Navbar; 