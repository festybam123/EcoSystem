import React from 'react';
import '../styles/design-system.css';
import './Programs.css';


const Programs = () =>
  React.createElement(
    'main',
    null,
    React.createElement(
      'section',
      { className: 'section programs-section' },
      React.createElement('h2', { className: 'section-title' }, 'Our Programs'),
      React.createElement(
        'div',
        { className: 'programs-list' },
        // Environmental Health
        React.createElement(
          'div',
          { className: 'program-card' },
          React.createElement('h3', null, 'Environmental Health'),
          React.createElement(
            'ul',
            null,
            React.createElement('li', null, 'Waste management education'),
            React.createElement('li', null, 'Pollution awareness'),
            React.createElement('li', null, 'Sanitation campaigns')
          )
        ),
        // Occupational Health & Safety
        React.createElement(
          'div',
          { className: 'program-card' },
          React.createElement('h3', null, 'Occupational Health & Safety'),
          React.createElement(
            'ul',
            null,
            React.createElement('li', null, 'Workplace risk assessment training'),
            React.createElement('li', null, 'Fire safety awareness'),
            React.createElement('li', null, 'PPE education')
          )
        ),
        // Community Outreach
        React.createElement(
          'div',
          { className: 'program-card' },
          React.createElement('h3', null, 'Community Outreach'),
          React.createElement(
            'ul',
            null,
            React.createElement('li', null, 'School awareness programs'),
            React.createElement('li', null, 'Market safety campaigns'),
            React.createElement('li', null, 'Public health education')
          )
        ),
        // Research & Advocacy
        React.createElement(
          'div',
          { className: 'program-card' },
          React.createElement('h3', null, 'Research & Advocacy'),
          React.createElement(
            'ul',
            null,
            React.createElement('li', null, 'Exposure studies'),
            React.createElement('li', null, 'Policy engagement'),
            React.createElement('li', null, 'Data-driven interventions')
          )
        )
      )
    )
  );

export default Programs;
