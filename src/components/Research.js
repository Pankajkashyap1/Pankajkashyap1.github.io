import React from 'react';
import { FaShieldHalved, FaMicrochip, FaBrain, FaFlask } from 'react-icons/fa6';
import './Research.css';

function Research() {
  const researchAreas = [
    {
      icon: <FaShieldHalved />,
      title: 'Hardware Security & Side-Channel Analysis',
      description:
        'Investigating Electromagnetic (EM) Side-Channel Attacks on IoT devices and smart cards, including USRP emission capture, systematic trace collection, and template attacks for AES key recovery.'
    },
    {
      icon: <FaMicrochip />,
      title: 'Embedded & FPGA Security Platforms',
      description:
        'Hands-on experimentation with hardware security testbeds and microcontrollers including FPGA platforms, Sakura-GW, ChipWhisperer, and Nordic nRF DK (PCA10040) firmware development.'
    },
    {
      icon: <FaBrain />,
      title: 'AI/ML & NLP Integration',
      description:
        'Leveraging Machine Learning, Deep Learning, and Natural Language Processing—from neural machine translation and intelligent systems to bridging AI/ML with hardware security.'
    }
  ];

  return (
    <section id="research">
      <h2><FaFlask /> Research Focus</h2>
      <div className="research-grid">
        {researchAreas.map((area, index) => (
          <div className="research-card" key={index}>
            <div className="research-icon">{area.icon}</div>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Research;
