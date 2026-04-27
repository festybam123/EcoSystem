import React from 'react';
import '../styles/design-system.css';
import './Projects.css';


const Projects = () =>
  React.createElement(
    'main',
    null,
    React.createElement(
      'section',
      { className: 'section projects-section' },
      React.createElement('h2', { className: 'section-title' }, 'Community Safety & Health Awareness Program – Nigeria'),
      React.createElement(
        'div',
        { className: 'project-details' },
        // Problem
        React.createElement(
          'div',
          { className: 'project-block' },
          React.createElement('h3', null, 'Problem'),
          React.createElement('p', null, 'Many communities and workplaces lack awareness of environmental and occupational hazards.')
        ),
        // Solution
        React.createElement(
          'div',
          { className: 'project-block' },
          React.createElement('h3', null, 'Solution'),
          React.createElement('p', null, 'EHI provides training, awareness campaigns, and simple safety tools.')
        ),
        // Activities
        React.createElement(
          'div',
          { className: 'project-block' },
          React.createElement('h3', null, 'Activities'),
          React.createElement(
            'ul',
            null,
            React.createElement('li', null, 'Safety workshops'),
            React.createElement('li', null, 'Risk awareness campaigns'),
            React.createElement('li', null, 'Community engagement')
          )
        ),
        // Target
        React.createElement(
          'div',
          { className: 'project-block' },
          React.createElement('h3', null, 'Target'),
          React.createElement(
            'ul',
            null,
            React.createElement('li', null, 'Schools'),
            React.createElement('li', null, 'Market traders'),
            React.createElement('li', null, 'Workers')
          )
        ),
        // Expected Impact
        React.createElement(
          'div',
          { className: 'project-block' },
          React.createElement('h3', null, 'Expected Impact'),
          React.createElement('p', null, 'Reduced accidents, improved health awareness, safer communities.')
        )
      )
    )
  );

export default Projects;
