import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="main-footer">
    <div className="footer-content">
      <p>&copy; {new Date().getFullYear()} EcoSafe Health Initiative. All rights reserved.</p>
        <p>
          <a href="mailto:info@ecosafehealth.org">info@ecosafehealth.org</a> |
          <NavLink to="/contact"> Contact Us</NavLink>
        </p>
    </div>
  </footer>
);

export default Footer;
