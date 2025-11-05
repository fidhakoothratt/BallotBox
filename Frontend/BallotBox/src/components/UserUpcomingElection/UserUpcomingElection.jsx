// src/components/UpcomingElections.js
import React from 'react';
import './UserUpcomingElection.css';

const UpcomingElections = ({ elections }) => {
  if (!elections || elections.length === 0) {
    return (
      <div className="no-elections">
        <h2>No Upcoming Elections</h2>
        <p>There are no scheduled elections at the moment.</p>
      </div>
    );
  }

  return (
    <div className="upcoming-elections">
      <h2>Upcoming Elections</h2>
      <div className="elections-grid">
        {elections.map(election => (
          <div key={election.id} className="election-card upcoming">
            <div className="election-header">
              <h3>{election.title}</h3>
              <span className="status-badge upcoming">Upcoming</span>
            </div>
            <p className="election-description">{election.description}</p>
            
            <div className="election-details">
              <div className="detail">
                <span className="label">Starts:</span>
                <span className="value">{new Date(election.startDate).toLocaleDateString()}</span>
              </div>
              <div className="detail">
                <span className="label">Ends:</span>
                <span className="value">{new Date(election.endDate).toLocaleDateString()}</span>
              </div>
              <div className="detail">
                <span className="label">Candidates:</span>
                <span className="value">{election.candidates}</span>
              </div>
            </div>

            <div className="countdown">
              <div className="countdown-label">Starts in:</div>
              <div className="countdown-timer">
                {Math.ceil((new Date(election.startDate) - new Date()) / (1000 * 60 * 60 * 24))} days
              </div>
            </div>

            <div className="election-actions">
              <button className="btn btn-outline">
                View Details
              </button>
              <button className="btn btn-outline">
                Set Reminder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingElections;
