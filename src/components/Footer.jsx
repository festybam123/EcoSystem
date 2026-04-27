import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="main-footer">
    <div className="footer-content">
      <p>&copy; {new Date().getFullYear()} EcoSafe Health Initiative. All rights reserved.</p>
      <p>
        <a href="mailto:info@ecosafehealth.org">info@ecosafehealth.org</a> |
        <a href="/contact"> Contact Us</a>
      </p>
    </div>
  </footer>
);

export default Footer;
