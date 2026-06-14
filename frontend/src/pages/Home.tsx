import React from 'react';
import heroImg from '../assets/undraw_real-time-collaboration_bchs.svg';

function Home() {
  return (
    <div className="page">
      <div className="home-hero">
        <div className="home-text">
          <p className="home-tagline">Team coordination, simplified.</p>
          <h1>Meeting Manager</h1>
          <p className="home-desc">
            Your central hub for organizing development team meetings.
            Schedule rooms, track upcoming sessions, and keep every
            team in sync — all in one calm, efficient place.
          </p>
          <a href="/meetings" className="btn btn-primary home-cta">View Meetings</a>
        </div>
        <div className="home-svg">
          <img src={heroImg} alt="Team collaboration" />
        </div>
      </div>
    </div>
  );
}

export default Home;