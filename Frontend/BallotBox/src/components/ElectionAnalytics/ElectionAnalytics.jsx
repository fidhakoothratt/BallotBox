// src/components/ElectionAnalytics.js
import React from 'react';
import './ElectionAnalytics.css';

const ElectionAnalytics = ({ elections }) => {
  // Mock analytics data
  const analyticsData = {
    totalElections: 15,
    totalVotes: 12500,
    averageTurnout: '78%',
    participationTrend: [65, 72, 78, 75, 82, 85],
    constituencyStats: [
      { name: 'North District', turnout: '85%', totalVoters: 2500 },
      { name: 'South District', turnout: '72%', totalVoters: 1800 },
      { name: 'East District', turnout: '79%', totalVoters: 2200 },
      { name: 'West District', turnout: '76%', totalVoters: 1900 }
    ]
  };

  return (
    <div className="election-analytics">
      <h2>Election Analytics</h2>
      
      <div className="analytics-overview">
        <div className="stat-card">
          <h3>Total Elections</h3>
          <div className="stat-number">{analyticsData.totalElections}</div>
        </div>
        <div className="stat-card">
          <h3>Total Votes Cast</h3>
          <div className="stat-number">{analyticsData.totalVotes.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <h3>Average Turnout</h3>
          <div className="stat-number">{analyticsData.averageTurnout}</div>
        </div>
        <div className="stat-card">
          <h3>Active Voters</h3>
          <div className="stat-number">8,400</div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>Participation Trend</h3>
          <div className="participation-chart">
            {analyticsData.participationTrend.map((value, index) => (
              <div key={index} className="chart-bar-container">
                <div 
                  className="chart-bar" 
                  style={{ height: `${value}%` }}
                  title={`${value}%`}
                ></div>
                <span className="chart-label">E{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Constituency Performance</h3>
          <div className="constituency-stats">
            {analyticsData.constituencyStats.map((constituency, index) => (
              <div key={index} className="constituency-item">
                <div className="constituency-info">
                  <span className="constituency-name">{constituency.name}</span>
                  <span className="constituency-voters">{constituency.totalVoters} voters</span>
                </div>
                <div className="turnout-info">
                  <span className="turnout-percentage">{constituency.turnout}</span>
                  <div className="turnout-bar">
                    <div 
                      className="turnout-progress" 
                      style={{ width: constituency.turnout }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="detailed-analytics">
        <h3>Recent Election Performance</h3>
        <div className="analytics-table">
          <table>
            <thead>
              <tr>
                <th>Election</th>
                <th>Date</th>
                <th>Total Votes</th>
                <th>Turnout</th>
                <th>Winner Margin</th>
              </tr>
            </thead>
            <tbody>
              {elections.map(election => (
                <tr key={election.id}>
                  <td>{election.title}</td>
                  <td>{new Date(election.endDate).toLocaleDateString()}</td>
                  <td>{election.totalVotes}</td>
                  <td>{election.turnout}</td>
                  <td>
                    {Math.round((election.winnerVotes / election.totalVotes) * 100)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ElectionAnalytics;