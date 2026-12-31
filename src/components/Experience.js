import React from 'react';
import { FaBriefcase, FaBuilding, FaCalendarDays, FaLocationDot } from 'react-icons/fa6';
import './Experience.css';

function Experience() {
  const experiences = [
    {
      role: 'Junior Research Fellow (JRF)',
      organization: 'Indian Institute of Technology Bhilai',
      location: 'Bhilai, Chhattisgarh, India',
      duration: 'Sep 2025 – Dec 2025',
      description:
        'Worked on a DRDO-funded research project titled “Electromagnetic Side Channel Attack on IoT Devices and Smart Card” under the supervision of Dr. Sk. Subidh Ali in the Department of Computer Science & Engineering. Focused on AES cryptographic operations, MCU architectures, USRP EM emission capture, systematic trace collection, and template attacks to recover secret AES keys.'
    },
    {
      role: 'Summer Intern',
      organization: 'Indian Institute of Technology Bhilai',
      location: 'Bhilai, Chhattisgarh, India',
      duration: 'May 2023 – Aug 2023',
      description:
        'Completed a Summer Internship in the Department of Computer Science & Engineering at IIT Bhilai. Worked on “Smart Voice Assistant using AI and efficient face recognition of moving people for help desk in IIT Bhilai.”'
    }
  ];

  return (
    <section id="experience">
      <h2><FaBriefcase /> Experience</h2>
      <div className="experience-list">
        {experiences.map((exp, index) => (
          <div className="experience-item" key={index}>
            <div className="exp-sidebar">
              <div className="exp-dot"></div>
              <div className="exp-line"></div>
            </div>
            <div className="exp-content">
              <div className="exp-header">
                <h3>{exp.role}</h3>
                <span className="exp-duration"><FaCalendarDays /> {exp.duration}</span>
              </div>
              <div className="exp-sub-header">
                <span className="exp-org"><FaBuilding /> {exp.organization}</span>
                <span className="exp-location"><FaLocationDot /> {exp.location}</span>
              </div>
              <p className="exp-description">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
