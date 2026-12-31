import React from 'react';
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa6';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/in/pankaj-kashyap-098141261/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="https://github.com/Pankajkashyap1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a href="mailto:pankajkashyap@iitbhilai.ac.in" aria-label="Email">
            <FaEnvelope />
          </a>
        </div>
        <p className="footer-info">
          © {new Date().getFullYear()} <b>Pankaj Kashyap</b>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
