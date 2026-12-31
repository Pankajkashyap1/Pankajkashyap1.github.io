import React from 'react';
import { FaCodeBranch, FaGithub, FaCalendarDays, FaBuildingColumns } from 'react-icons/fa6';
import './Projects.css';

function Projects() {
  const [filter, setFilter] = React.useState('all');

  const projects = [
    {
      category: 'hardware',
      title: 'PRESENT Ultra-Lightweight Block Cipher Implementation & Side-Channel Attack',
      description:
        'Breaking the PRESENT cipher with ChipWhisperer-Lite. Generates PRESENT cipher firmware for Xmega and STM32 target boards and performs Linear Analysis, Differential Analysis, and Power Side-Channel Attacks.',
      tags: ['Hardware Security', 'ChipWhisperer-Lite', 'Power Attack', 'Xmega / STM32'],
      github: 'https://github.com/Pankajkashyap1/PRESENT-An-Ultra-Lightweight-Block-Cipher-Implementaion-'
    },
    {
      category: 'vision',
      title: 'Multimodal Face Forgery Detection with Weak Localization and Evidence-Guided Explanations',
      description:
        'A multimodal deepfake face detection framework combining RGB semantic features, wavelet frequency cues, and SRM-based noise residuals via gated fusion for real/fake classification, weak localization, and evidence-guided explanations.',
      tags: ['Deep Learning', 'Multimodal AI', 'Deepfake Detection', 'Python'],
      github: 'https://github.com/Pankajkashyap1/deepfake_detection'
    },
    {
      category: 'vision',
      title: 'Smart Voice-Assistant & Face Recognition Help Desk',
      duration: 'May 2023 – Aug 2023',
      affiliation: 'Indian Institute of Technology Bhilai',
      description:
        'State-of-the-art campus help desk system leveraging AI voice assistance and real-time face recognition of moving individuals to personalize and enhance interactions for students, faculty, and staff at IIT Bhilai.',
      tags: ['Machine Learning', 'Deep Learning', 'NLP', 'Python', 'Ubuntu'],
      github: 'https://github.com/Pankajkashyap1/Smart_HelpDesk_IIT-Bhilai'
    },
    {
      category: 'nlp',
      title: 'Hindi to Chhattisgarhi Language Machine Translation',
      duration: 'Nov 2022 – Present',
      affiliation: 'Atal Bihari Vajpayee University (ABVV), Bilaspur',
      description:
        'Neural machine translation system trained using LSTM networks to translate between Hindi and Chhattisgarhi.',
      tags: ['NLP', 'LSTM', 'Neural Machine Translation', 'Python'],
      github: 'https://github.com/Pankajkashyap1/Hindi_2_Chhattisgarhi_Translation'
    }
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'hardware', label: 'Hardware Security' },
    { id: 'vision', label: 'AI / Vision' },
    { id: 'nlp', label: 'AI / NLP' }
  ];

  const getCategoryLabel = (category) => {
    const match = categories.find((cat) => cat.id === category);
    return match ? match.label : category;
  };

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((proj) => proj.category === filter);

  return (
    <section id="projects">
      <h2><FaCodeBranch /> Projects</h2>

      <div className="filter-wrapper">
        <div className="filter-buttons">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="proj-list">
        {filteredProjects.map((proj, index) => (
          <div className="proj-item" key={index}>
            <div className="proj-tag">{getCategoryLabel(proj.category)}</div>
            <div className="proj-content">
              <h3 className="proj-title">
                {proj.github ? (
                  <a href={proj.github} target="_blank" rel="noopener noreferrer">
                    {proj.title}
                  </a>
                ) : (
                  proj.title
                )}
              </h3>
              {(proj.affiliation || proj.duration) && (
                <div className="proj-meta">
                  {proj.affiliation && (
                    <span><FaBuildingColumns /> {proj.affiliation}</span>
                  )}
                  {proj.duration && (
                    <span><FaCalendarDays /> {proj.duration}</span>
                  )}
                </div>
              )}
              <p className="proj-description">{proj.description}</p>
              <div className="proj-footer">
                <div className="proj-tags">
                  {proj.tags.map((tag, idx) => (
                    <span className="proj-pill" key={idx}>{tag}</span>
                  ))}
                </div>
                {proj.github && (
                  <a
                    href={proj.github}
                    className="proj-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> View on GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
