import React from 'react';
import aboutImg from '../assets/undraw_designer-mindset_bxms.svg';

function About() {
  return (
    <div className="page">
      <h1>About</h1>
      <div className="about-layout">
        <div className="about-cards">
          <div className="form-card">
            <h2>The System</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Meeting Manager is a full-stack application built for managing
              development team meetings in a hi-tech company. Teams can schedule
              meetings, assign rooms, and track upcoming and past sessions —
              all in one clean interface.
            </p>
          </div>
          <div className="form-card" style={{ marginTop: '1rem' }}>
            <h2>The Developer</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Built by Tamar bat Yehudit — full-stack development student at
              John Bryce. Focused on clean code, thoughtful
              design, and building things that work.
            </p>
          </div>
        </div>
        <div className="about-img">
          <img src={aboutImg} alt="Developer mindset" />
        </div>
      </div>
    </div>
  );
}

export default About;