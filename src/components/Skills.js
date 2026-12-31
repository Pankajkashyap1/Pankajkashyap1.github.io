import React from 'react';
import { FaRobot, FaMicrochip, FaCode, FaDatabase, FaBrain } from 'react-icons/fa';
import './Skills.css';

function Skills() {
  const skillCategories = [
    {
      title: 'Hardware Security & Embedded',
      icon: <FaMicrochip />,
      skills: [
        'Side-Channel Attack',
        'USRP',
        'ChipWhisperer',
        'Sakura-GW',
        'FPGA',
        'nRF DK (PCA10040)',
        'Firmware Development'
      ]
    },
    {
      title: 'AI, Machine Learning & NLP',
      icon: <FaRobot />,
      skills: [
        'Machine Learning',
        'Deep Learning',
        'Natural Language Processing (NLP)',
        'Scikit-learn',
        'Speech Recognition',
        'Conversational AI',
        'Text Analytics',
        'Microsoft Azure AI/NLP'
      ]
    },
    {
      title: 'Data Science & Big Data',
      icon: <FaDatabase />,
      skills: [
        'Pandas',
        'NumPy',
        'Exploratory Data Analysis',
        'Feature Engineering',
        'Hypothesis Testing',
        'Apache Spark',
        'SparkSQL',
        'Hadoop'
      ]
    },
    {
      title: 'Programming & Tools',
      icon: <FaCode />,
      skills: [
        'Python',
        'C',
        'C++',
        'Java',
        'JavaScript',
        'Android Studio',
        'Git',
        'Ubuntu'
      ]
    }
  ];

  return (
    <section id="skills">
      <h2><FaBrain /> Skills</h2>
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div className="skills-card" key={index}>
            <div className="skills-card-header">
              <div className="skills-card-icon">{category.icon}</div>
              <h3>{category.title}</h3>
            </div>
            <div className="skills-badges">
              {category.skills.map((skill, idx) => (
                <span className="skill-pill" key={idx}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
