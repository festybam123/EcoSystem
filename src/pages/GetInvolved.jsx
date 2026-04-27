import React from 'react';
import '../styles/design-system.css';
import './GetInvolved.css';

const GetInvolved = () =>
  React.createElement(
    'main',
    null,
    React.createElement(
      'section',
      { className: 'section get-involved-section' },
      React.createElement('h2', { className: 'section-title' }, 'Get Involved'),
      React.createElement(
        'div',
        { className: 'get-involved-list' },
        React.createElement(
          'div',
          { className: 'get-involved-card' },
          React.createElement('h3', null, 'Volunteer With Us'),
          React.createElement('p', null, 'Join our mission and help create safer environments.'),
          React.createElement('button', { className: 'btn orange' }, 'Apply Now')
        ),
        React.createElement(
          'div',
          { className: 'get-involved-card' },
          React.createElement('h3', null, 'Partner With Us'),
          React.createElement('p', null, 'We collaborate with organizations, NGOs, and institutions.')
        ),
        React.createElement(
          'div',
          { className: 'get-involved-card' },
          React.createElement('h3', null, 'Become a Member'),
          React.createElement('p', null, 'Support and grow with EHI.')
        )
      )
    )
  );

export default GetInvolved;
