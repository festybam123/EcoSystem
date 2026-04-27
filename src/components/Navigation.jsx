import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => (
  <nav className="main-nav">
    <ul>
      <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : undefined}>Home</NavLink></li>
      <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : undefined}>About</NavLink></li>
      <li><NavLink to="/programs" className={({ isActive }) => isActive ? 'active' : undefined}>Programs</NavLink></li>
      <li><NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : undefined}>Projects</NavLink></li>
      <li><NavLink to="/get-involved" className={({ isActive }) => isActive ? 'active' : undefined}>Get Involved</NavLink></li>
      <li><NavLink to="/donation" className={({ isActive }) => isActive ? 'active' : undefined}>Donation</NavLink></li>
      <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : undefined}>Contact</NavLink></li>
    </ul>
  </nav>
);

export default Navigation;
