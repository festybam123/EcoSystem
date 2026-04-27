import React from 'react';
import '../styles/design-system.css';
import './Donation.css';

const Donation = () =>
  React.createElement(
    'main',
    null,
    React.createElement(
      'section',
      { className: 'section donation-section' },
      React.createElement('h2', { className: 'section-title' }, 'Why Donate?'),
      React.createElement(
        'ul',
        { className: 'donation-list' },
        React.createElement('li', null, 'Train communities'),
        React.createElement('li', null, 'Deliver safety programs'),
        React.createElement('li', null, 'Conduct research')
      ),
      React.createElement('h3', { className: 'donation-cta' }, 'Make a Difference Today'),
      React.createElement('button', { className: 'btn orange' }, 'Donate Now'),
      React.createElement(
        'div',
        { className: 'payment-integrations' },
        React.createElement('span', { className: 'paystack' }, 'Paystack'),
        React.createElement('span', { className: 'flutterwave' }, 'Flutterwave')
      )
    )
  );

export default Donation;
