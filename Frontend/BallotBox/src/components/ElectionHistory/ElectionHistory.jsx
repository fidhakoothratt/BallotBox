// src/components/ElectionHistory.js
import React, { useState } from 'react';
import './ElectionHistory.css';

const ElectionHistory = ({ elections }) => {
  const [selectedElection, setSelectedElection] = useState(null);

  if (!elections || elections.length === 0) {
    return (
      <div className="no-elections">
        <h2>No Past Elections</h2>
        <p>No election history available.</p>
      </div>
    );
  }

  return (
    <div className="election-history">
      <h2>Election History</h2>
      
      <div className="history-content">
        <div className="elections-list">
          {elections.map(election => (
            <div 
              key={election.id} 
              className={`history-card ${selectedElection?.id === election.id ? 'selected' : ''}`}
              onClick={() => setSelectedElection(election)}
            >
              <div className="history-card-header">
                <h4>{election.title}</h4>
                <span className="status-badge completed">Completed</span>
              </div>
              <div className="history-card-details">
                <div className="detail">
                  <span>Date:</span>
                  <span>{new Date(election.endDate).toLocaleDateString()}</span>
                </div>
                <div className="detail">
                  <span>Winner:</span>
                  <span className="winner">{election.winner}</span>
                </div>
                <div className="detail">
                  <span>Total Votes:</span>
                  <span>{election.totalVotes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedElection && (
          <div className="election-details-panel">
            <h3>{selectedElection.title}</h3>
            <div className="result-summary">
              <h4>Result Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <label>Winner</label>
                  <span className="winner-name">{selectedElection.winner}</span>
                </div>
                <div className="summary-item">
                  <label>Winner Votes</label>
                  <span>{selectedElection.winnerVotes}</span>
                </div>
                <div className="summary-item">
                  <label>Total Votes</label>
                  <span>{selectedElection.totalVotes}</span>
                </div>
                <div className="summary-item">
                  <label>Turnout</label>
                  <span>{selectedElection.turnout}</span>
                </div>
              </div>
            </div>

            <div className="candidate-breakdown">
              <h4>Candidate Performance</h4>
              <div className="candidates-list">
                <div className="candidate-item winner">
                  <span className="candidate-name">{selectedElection.winner}</span>
                  <span className="candidate-votes">{selectedElection.winnerVotes} votes</span>
                  <div className="vote-bar">
                    <div 
                      className="vote-progress" 
                      style={{ width: `${(selectedElection.winnerVotes / selectedElection.totalVotes) * 100}%` }}
                    ></div>
                  </div>
                </div>
                {/* Add more candidate items as needed */}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ElectionHistory;