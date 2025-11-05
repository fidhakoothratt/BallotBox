// src/components/ProfileSection.js
import React from 'react';
import './UserProfile.css';

const ProfileSection = ({ userData }) => {
  if (!userData) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-section">
      <div className="profile-header">
        <div className="profile-image">
          <img src={userData.profileImage} alt={userData.name} />
        </div>
        <div className="profile-info">
          <h2>{userData.name}</h2>
          <p className="email">{userData.email}</p>
          <p className="voter-id">Voter ID: {userData.voterId}</p>
        </div>
      </div>

      <div className="profile-details">
        <div className="detail-card">
          <h3>Personal Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Full Name</label>
              <span>{userData.name}</span>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <span>{userData.email}</span>
            </div>
            <div className="detail-item">
              <label>Voter ID</label>
              <span>{userData.voterId}</span>
            </div>
            <div className="detail-item">
              <label>Constituency</label>
              <span>{userData.constituency}</span>
            </div>
            <div className="detail-item">
              <label>Registration Date</label>
              <span>{new Date(userData.registrationDate).toLocaleDateString()}</span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status ${userData.status.toLowerCase()}`}>
                {userData.status}
              </span>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <h3>Voting Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">12</div>
              <div className="stat-label">Elections Voted</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">95%</div>
              <div className="stat-label">Participation Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">3</div>
              <div className="stat-label">Years Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;