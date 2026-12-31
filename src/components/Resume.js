import React from 'react';
import { FaFileLines, FaLinkedin, FaGithub } from 'react-icons/fa6';
import './Resume.css';

function Resume() {
  return (
    <section id="resume">
      <h2><FaFileLines /> Resume</h2>
      <div className="resume-container">
        <div className="resume-icon-box">
          <FaFileLines />
        </div>
        <div className="resume-info">
          <p className="resume-text">
            My downloadable CV / Resume PDF will be added here soon. Meanwhile, you can view my full
            academic background, research experience, and projects on LinkedIn and GitHub.
          </p>
          <div className="resume-actions">
            <a
              className="btn btn-primary"
              href="https://www.linkedin.com/in/pankaj-kashyap-098141261/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin /> LinkedIn Profile
            </a>
            <a
              className="btn btn-outline"
              href="https://github.com/Pankajkashyap1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
