import React from 'react';
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaBuildingColumns,
  FaShieldHalved,
  FaMicrochip,
  FaBrain
} from 'react-icons/fa6';
import './Hero.css';

function Hero() {
  const tags = [
    { icon: <FaShieldHalved />, text: 'Hardware Security' },
    { icon: <FaMicrochip />, text: 'Side-Channel Analysis' },
    { icon: <FaBrain />, text: 'AI / ML & NLP' }
  ];

  return (
    <section className="hero" id="about">
      <div className="hero-grid">
        <div className="hero-profile">
          <div className="profile-card">
            <img
              className="profile-image"
              src={`${process.env.PUBLIC_URL}/pankaj_profile.jpg`}
              alt="Pankaj Kashyap"
            />
          </div>
        </div>

        <div className="hero-content">
          <header className="hero-header">
            <h1 className="hero-name">Pankaj Kashyap</h1>
            <h3 className="hero-subtitle">PhD Scholar, Computer Science &amp; Engineering</h3>
          </header>

          <div className="hero-bio">
            <p>
              I am a <b>PhD Scholar</b> in the Department of Computer Science &amp; Engineering at the
              Indian Institute of Technology Bhilai, working under the supervision of{' '}
              <a
                href="https://scholar.google.com/citations?user=BdDCoeEAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
              >
                Dr. Sk. Subidh Ali
              </a>
              . My research focuses on <b>Hardware Security</b>, with prior experience in{' '}
              <b>AI/ML and NLP</b>, and a long-term goal of integrating both domains.
            </p>
            <p>
              I hold a Master of Computer Applications (<b>MCA — Gold Medalist</b>, 2023) and a
              Bachelor&apos;s degree in Computer Science (2021) from Atal Bihari Vajpayee
              Vishwavidyalaya (ABVV), Bilaspur.
            </p>
          </div>

          <div className="info-list">
            <div className="info-item">
              <FaBuildingColumns />
              <span>IIT Bhilai, India</span>
            </div>
            <div className="info-item">
              <FaEnvelope />
              <span>pankajkashyap@iitbhilai.ac.in</span>
            </div>
            <div className="info-item">
              <FaLocationDot />
              <span>Bhilai / Pandaria, Chhattisgarh</span>
            </div>
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/Pankajkashyap1"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/pankaj-kashyap-098141261/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>

          <div className="hero-tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag-pill">
                {tag.icon}
                {tag.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
