import React, { useState } from 'react';
import './BallotBoxLogin.css';
import { Link, useLocation } from 'react-router-dom';


function BallotBoxLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Login Data:', formData);
    setIsLoading(false);
  };

  return (
    <div className="futuristic-login">
      {/* Animated Background */}
      <div className="login-bg">
        <div className="floating-grid"></div>
        <div className="energy-orb orb-1"></div>
        <div className="energy-orb orb-2"></div>
        <div className="energy-orb orb-3"></div>
        <div className="scan-lines"></div>
      </div>

      {/* Main Content */}
      <div className="login-container glass-entrance">
        {/* Futuristic Header */}
        <div className="login-header">
          <div className="hologram-logo">
            <div className="logo-core">🗳️</div>
            <div className="logo-ring"></div>
            <div className="logo-glow"></div>
          </div>

        </div>

        {/* Compact Login Box */}
        <div className="login-box">
          <div className="box-header">
            <div className="status-indicators">
              <div className="indicator secure"></div>
              <div className="indicator active"></div>
              <div className="indicator ready"></div>
            </div>
            <div className="box-title">VOTER LOGIN</div>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-field">
              <div className="input-header">
                <span className="input-label">EMAIL IDENTIFIER</span>
                <span className="input-required">*REQUIRED</span>
              </div>
              <div className="input-container">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="user@domain.com"
                  required
                  className="cyber-input"
                />
                <div className="input-glow"></div>
                <div className="input-icon">📧</div>
              </div>
            </div>

            <div className="input-field">
              <div className="input-header">
                <span className="input-label">SECURITY KEY</span>
                <span className="input-required">*ENCRYPTED</span>
              </div>
              <div className="input-container">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  required
                  className="cyber-input"
                />
                <div className="input-glow"></div>
                <div className="input-icon">🔐</div>
              </div>
            </div>

            <div className="form-options">
              <Link
                to="/signup"
                className={` cyber-link ${location.pathname === '/login' ? 'active' : ''}` }
              >
                REGISTER ACCOUNT
              </Link>
            
              <a href="#forgot" className="cyber-link">FORGOT PASSWORD</a>
            </div>



            <button
              type="submit"
              className={`login-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              <span className="btn-text">
                {isLoading ? 'INITIATING...' : 'LOGIN'}
              </span>
              <div className="btn-glow"></div>
              <div className="btn-progress"></div>
            </button>
          </form>
        </div>


        {/* System Status */}

      </div>

      {/* Floating Particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}></div>
        ))}
      </div>
    </div>
  );
}

export default BallotBoxLogin;