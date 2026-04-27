import React from 'react';
import '../styles/design-system.css';
import './Contact.css';

const Contact = () =>
  React.createElement(
    'main',
    null,
    React.createElement(
      'section',
      { className: 'section contact-section' },
      React.createElement('h2', { className: 'section-title' }, 'Contact Us'),
      React.createElement(
        'div',
        { className: 'contact-info' },
        React.createElement('p', null, 'Email: info@ecosafehealth.org'),
        React.createElement('p', null, 'Phone: +234 XXX XXX XXXX'),
        React.createElement('p', null, 'WhatsApp: +234 XXX XXX XXXX')
      ),
      React.createElement(
        'form',
        { className: 'contact-form', autoComplete: 'off' },
        React.createElement('input', {
          type: 'text',
          name: 'name',
          placeholder: 'Name',
          className: 'contact-input',
          required: true
        }),
        React.createElement('input', {
          type: 'email',
          name: 'email',
          placeholder: 'Email',
          className: 'contact-input',
          required: true
        }),
        React.createElement('textarea', {
          name: 'message',
          placeholder: 'Message',
          className: 'contact-textarea',
          rows: 5,
          required: true
        }),
        React.createElement('button', { type: 'submit', className: 'btn blue' }, 'Send Message')
      )
    )
  );

export default Contact;
