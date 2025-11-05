// src/components/ActiveElections.js
import React from 'react';
import './UserActiveElection.css';

const ActiveElections = ({ elections }) => {
  if (!elections || elections.length === 0) {
    return (
      <div className="no-elections">
        <h2>No Active Elections</h2>
        <p>There are currently no active elections.</p>
      </div>
    );
  }

  return (
    <div className="active-elections">
      <h2>Active Elections</h2>
      <div className="elections-grid">
        {elections.map(election => (
          <div key={election.id} className="election-card active">
            <div className="election-header">
              <h3>{election.title}</h3>
              <span className="status-badge active">Active</span>
            </div>
            <p className="election-description">{election.description}</p>
            
            <div className="election-details">
              <div className="detail">
                <span className="label">Start Date:</span>
                <span className="value">{new Date(election.startDate).toLocaleDateString()}</span>
              </div>
              <div className="detail">
                <span className="label">End Date:</span>
                <span className="value">{new Date(election.endDate).toLocaleDateString()}</span>
              </div>
              <div className="detail">
                <span className="label">Candidates:</span>
                <span className="value">{election.candidates}</span>
              </div>
              <div className="detail">
                <span className="label">Total Voters:</span>
                <span className="value">{election.totalVoters}</span>
              </div>
            </div>

            <div className="election-actions">
              {election.voted ? (
                <button className="btn voted" disabled>
                  ✓ Already Voted
                </button>
              ) : (
                <button className="btn vote-now">
                  Vote Now
                </button>
              )}
              <button className="btn btn-outline">
                View Candidates
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveElections;