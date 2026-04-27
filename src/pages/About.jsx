import React from 'react';
import '../styles/design-system.css';
import './About.css';


const About = () =>
  React.createElement(
    'main',
    null,
    // WHO WE ARE
    React.createElement(
      'section',
      { className: 'section about-who' },
      React.createElement('h2', { className: 'section-title' }, 'Who We Are'),
      React.createElement(
        'p',
        { className: 'section-subtitle' },
        'EcoSafe Health Initiative (EHI) is dedicated to addressing environmental and occupational health challenges through sustainable and community-driven solutions.'
      )
    ),
    // MISSION
    React.createElement(
      'section',
      { className: 'section about-mission' },
      React.createElement('h2', { className: 'section-title' }, 'Our Mission'),
      React.createElement(
        'p',
        { className: 'section-subtitle' },
        'To protect and improve human health by reducing environmental and workplace risks.'
      )
    ),
    // VISION
    React.createElement(
      'section',
      { className: 'section about-vision' },
      React.createElement('h2', { className: 'section-title' }, 'Our Vision'),
      React.createElement(
        'p',
        { className: 'section-subtitle' },
        'A world where people live and work in safe and healthy environments.'
      )
    ),
    // FOUNDER'S MESSAGE
    React.createElement(
      'section',
      { className: 'section about-founder' },
      React.createElement('h2', { className: 'section-title' }, "Founder's Message"),
      React.createElement(
        'blockquote',
        { className: 'founder-message' },
        '“As a professional with a background in public health, environmental health, and safety, I have witnessed the impact of poor safety systems in our communities. EcoSafe Health Initiative was founded to bridge this gap and create lasting change.”'
      )
    ),
    // CORE VALUES
    React.createElement(
      'section',
      { className: 'section about-values' },
      React.createElement('h2', { className: 'section-title' }, 'Core Values'),
      React.createElement(
        'ul',
        { className: 'core-values-list' },
        React.createElement('li', null, 'Safety First'),
        React.createElement('li', null, 'Integrity'),
        React.createElement('li', null, 'Community Impact'),
        React.createElement('li', null, 'Innovation'),
        React.createElement('li', null, 'Collaboration')
      )
    )
  );

export default About;
