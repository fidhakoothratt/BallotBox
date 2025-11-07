// src/components/UserDashboard/UserDashboard.js
import React from 'react';
import './UserDashboard.css';
import ActiveElections from '../UserActiveElection/UserActiveElection';
import UpcomingElections from '../UserUpcomingElection/UserUpcomingElection';
function UserDashboard() {
  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>Ballot Box</h1>
        <p>Manage your elections and voting activities</p>
      </div>

      {/* Your existing dashboard content */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Active Elections</h3>
          <div className="stat-number">2</div>
        </div>
        <div className="stat-card">
          <h3>Upcoming Elections</h3>
          <div className="stat-number">3</div>
        </div>
        <div className="stat-card">
          <h3>Votes Cast</h3>
          <div className="stat-number">15</div>
        </div>
      </div>
      {/* Rest of your dashboard components */}
       <div className="dashboard-header">
        <p>Active Elections</p>
      </div>
      <ActiveElections/>
    </div>
  );
}

export default UserDashboard;