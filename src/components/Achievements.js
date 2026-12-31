import React from 'react';
import { FaTrophy, FaAward, FaMedal, FaCertificate } from 'react-icons/fa6';
import './Achievements.css';

function Achievements() {
  const achievements = [
    {
      title: 'Gold Medalist — MCA',
      subtitle: 'Academic Excellence (2021 – 2023)',
      description:
        'Awarded the Gold Medal in Master of Computer Applications (84.35%) at Atal Bihari Vajpayee University (ABVV), Bilaspur.',
      icon: <FaTrophy />
    },
    {
      title: 'Qualified GATE CS (2025 / 2026)',
      subtitle: 'National Qualification',
      description:
        'Cleared the Graduate Aptitude Test in Engineering (GATE) in Computer Science and Information Technology.',
      icon: <FaMedal />
    },
    {
      title: 'Qualified UGC-NET',
      subtitle: 'National Qualification',
      description:
        'Qualified the National Eligibility Test (UGC-NET) in Computer Science, demonstrating national-level research and academic eligibility.',
      icon: <FaAward />
    },
    {
      title: 'Qualified CG-SET',
      subtitle: 'State-Level Qualification',
      description:
        'Successfully qualified the Chhattisgarh State Eligibility Test (CG-SET) in Computer Science.',
      icon: <FaCertificate />
    }
  ];

  const certifications = [
    'Introduction to Artificial Intelligence (AI) — IBM',
    'Natural Language Processing in Microsoft Azure — Microsoft',
    'Machine Translation — Karlsruhe Institute of Technology (KIT)',
    'Introduction to Big Data with Spark and Hadoop — IBM',
    'Natural Language Processing with Deep Learning — ABVV Bilaspur',
    'Exploratory Data Analysis for Machine Learning — IBM',
    'Python for Data Science, AI & Development — IBM',
    'What is Data Science? — IBM'
  ];

  return (
    <section id="achievements">
      <h2><FaTrophy /> Achievements &amp; Certifications</h2>
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <div className="achievement-icon">{item.icon}</div>
            <div className="achievement-info">
              <span className="achievement-subtitle">{item.subtitle}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="certifications-box">
        <h3><FaCertificate /> Licenses &amp; Certifications</h3>
        <div className="certifications-list">
          {certifications.map((cert, idx) => (
            <span className="cert-pill" key={idx}>{cert}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
