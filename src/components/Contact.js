import React from 'react';
import { FaEnvelope, FaLinkedinIn, FaGithub, FaLocationDot } from 'react-icons/fa6';
import './Contact.css';

function Contact() {
  const contacts = [
    {
      label: 'Email',
      value: 'pankajkashyap@iitbhilai.ac.in',
      href: 'mailto:pankajkashyap@iitbhilai.ac.in',
      icon: <FaEnvelope />
    },
    {
      label: 'LinkedIn',
      value: 'Connect professionally',
      href: 'https://www.linkedin.com/in/pankaj-kashyap-098141261/',
      icon: <FaLinkedinIn />
    },
    {
      label: 'GitHub',
      value: 'View code & projects',
      href: 'https://github.com/Pankajkashyap1',
      icon: <FaGithub />
    }
  ];

  return (
    <section id="contact">
      <h2>Contact</h2>
      <p className="contact-subtitle">
        <FaLocationDot /> Indian Institute of Technology Bhilai, Chhattisgarh, India
      </p>

      <div className="contact-grid">
        {contacts.map((contact) => (
          <a
            key={contact.label}
            href={contact.href}
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-icon">{contact.icon}</div>
            <div className="contact-info">
              <strong>{contact.label}</strong>
              <small>{contact.value}</small>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
