import React from 'react';
import '../styles/design-system.css';
import './Home.css';


const Home = () =>
  React.createElement(
    'main',
    null,
    // HERO SECTION
    React.createElement(
      'section',
      { className: 'hero-section' },
      React.createElement(
        'div',
        { className: 'hero-bg' },
        React.createElement(
          'div',
          { className: 'hero-content' },
          React.createElement('h1', null, 'Safe Environment. Safe Work. Healthy Lives.'),
          React.createElement(
            'p',
            { className: 'hero-subtext' },
            'EcoSafe Health Initiative (EHI) works to protect communities and workers from environmental and occupational health risks through education, research, and practical interventions.'
          ),
          React.createElement(
            'div',
            { className: 'hero-buttons' },
            React.createElement('button', { className: 'btn orange' }, 'Donate Now'),
            React.createElement('button', { className: 'btn blue' }, 'Join Us')
          )
        )
      )
    ),
    // WHO WE ARE
    React.createElement(
      'section',
      { className: 'section who-we-are' },
      React.createElement('h2', { className: 'section-title' }, 'Who We Are'),
      React.createElement(
        'p',
        { className: 'section-subtitle' },
        'EcoSafe Health Initiative (EHI) is a non-profit organization committed to improving environmental and workplace health across Nigeria through awareness, training, and community-based programs.'
      ),
      React.createElement('button', { className: 'btn blue' }, 'Learn More')
    ),
    // FOCUS AREAS
    React.createElement(
      'section',
      { className: 'section focus-areas' },
      React.createElement('h2', { className: 'section-title' }, 'Our Focus Areas'),
      React.createElement(
        'div',
        { className: 'focus-cards' },
        React.createElement(
          'div',
          { className: 'card' },
          React.createElement('h3', null, '🌱 Environmental Health'),
          React.createElement('p', null, 'Promoting clean environments, waste management, and pollution control.')
        ),
        React.createElement(
          'div',
          { className: 'card' },
          React.createElement('h3', null, '🦺 Occupational Safety'),
          React.createElement('p', null, 'Improving workplace safety through training and hazard prevention.')
        ),
        React.createElement(
          'div',
          { className: 'card' },
          React.createElement('h3', null, '👥 Community Outreach'),
          React.createElement('p', null, 'Delivering health education in schools, markets, and communities.')
        ),
        React.createElement(
          'div',
          { className: 'card' },
          React.createElement('h3', null, '📊 Research & Advocacy'),
          React.createElement('p', null, 'Driving evidence-based solutions and policy change.')
        )
      )
    ),
    // FEATURED PROJECT
    React.createElement(
      'section',
      { className: 'section featured-project' },
      React.createElement('h2', { className: 'section-title' }, 'Featured Project'),
      React.createElement(
        'div',
        { className: 'card' },
        React.createElement('h3', null, 'Community Safety & Health Awareness Program – Nigeria'),
        React.createElement('p', null, 'We are educating communities and workers on fire safety, waste management, and workplace hazards to reduce preventable health risks.'),
        React.createElement('button', { className: 'btn orange' }, 'View Project')
      )
    ),
    // IMPACT
    React.createElement(
      'section', 
      { className: 'section impact' },
      React.createElement('h2', { className: 'section-title' }, 'Our Impact'),
      React.createElement(
        'div',
        { className: 'impact-stats' },
        React.createElement('div', { className: 'impact-card' }, React.createElement('span', null, '100+'), ' People Reached'),
        React.createElement('div', { className: 'impact-card' }, React.createElement('span', null, '2'), ' Communities Engaged'),
        React.createElement('div', { className: 'impact-card' }, React.createElement('span', null, '3'), ' Awareness Sessions Conducted')
      )
    ),
    // CALL TO ACTION
    React.createElement(
      'section',
      { className: 'section cta' },
      React.createElement('h2', { className: 'section-title' }, 'Help Us Create Safer Communities'),
      React.createElement(
        'div',
        { className: 'cta-buttons' },
        React.createElement('button', { className: 'btn orange' }, 'Donate Now'),
        React.createElement('button', { className: 'btn blue' }, 'Volunteer')
      )
    )
  );

export default Home;
