import React from 'react';
import { FaUserGraduate, FaBuildingColumns, FaBookOpen } from 'react-icons/fa6';
import './Overview.css';

function Overview() {
  const highlights = [
    {
      icon: <FaUserGraduate />,
      title: 'About',
      text: 'PhD Scholar in Computer Science and Engineering at IIT Bhilai, focused on Hardware Security and integrating AI/ML techniques.'
    },
    {
      icon: <FaBuildingColumns />,
      title: 'Education',
      text: 'MCA Gold Medalist (2023) and Bachelor’s in Computer Science (2021), Atal Bihari Vajpayee Vishwavidyalaya (ABVV), Bilaspur.'
    },
    {
      icon: <FaBookOpen />,
      title: 'Research Focus',
      text: 'Hardware Security, Electromagnetic Side-Channel Analysis, Embedded Systems, and AI/ML & NLP integration.'
    }
  ];

  return (
    <section id="overview">
      <h2>Overview</h2>
      <div className="overview-grid">
        {highlights.map((item) => (
          <article className="overview-card" key={item.title}>
            <div className="overview-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Overview;
