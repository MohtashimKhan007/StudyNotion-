import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faYoutube, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-section company-info">
          <img src="/assets/Logo/Logo-Full-Light.png" alt="StudyNotion" className="footer-logo" />
          <p>Empowering students with effective learning tools and quality education.</p>
          <div className="social-links">
            <a href="#"><FontAwesomeIcon icon={faFacebook} /></a>
            <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="#"><FontAwesomeIcon icon={faYoutube} /></a>
            <a href="#"><FontAwesomeIcon icon={faLinkedin} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><Link to="#">Articles</Link></li>
            <li><Link to="#">Blog</Link></li>
            <li><Link to="#">Chart Sheet</Link></li>
            <li><Link to="#">Code challenges</Link></li>
            <li><Link to="#">Docs</Link></li>
            <li><Link to="#">Projects</Link></li>
            <li><Link to="#">Videos</Link></li>
            <li><Link to="#">Workspaces</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><Link to="#">Help Center</Link></li>
            <li><Link to="#">FAQ</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="#">Careers</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Plans</h4>
          <ul>
            <li><Link to="#">Paid memberships</Link></li>
            <li><Link to="#">For students</Link></li>
            <li><Link to="#">Business solutions</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Community</h4>
          <ul>
            <li><Link to="#">Forums</Link></li>
            <li><Link to="#">Chapters</Link></li>
            <li><Link to="#">Events</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="footer-links">
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Cookie Policy</Link>
            <Link to="#">Terms</Link>
          </div>
          <p className="copyright">
            Made with <FontAwesomeIcon icon={faHeart} /> © 2024 StudyNotion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 