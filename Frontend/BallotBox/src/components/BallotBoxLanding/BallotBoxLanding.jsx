import React, { useState, useEffect } from 'react';
import './BallotBoxLanding.css';

const BallotBoxLanding = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: '🔒',
      title: 'Secure & Encrypted',
      description: 'Military-grade encryption ensures your votes remain confidential and tamper-proof'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Vote in seconds with our optimized platform and real-time results'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Accessible on any device with a seamless responsive experience'
    },
    {
      icon: '📊',
      title: 'Live Analytics',
      description: 'Real-time voting statistics and comprehensive result breakdowns'
    }
  ];

  const steps = [
    'Register & Verify Identity',
    'Browse Active Elections',
    'Cast Your Secure Vote',
    'View Live Results'
  ];

  return (
    <div className="ballot-landing">
      {/* Hero Section */}
      <section className={`hero ${isVisible ? 'visible' : ''}`}>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="title-main">Democracy</span>
              <span className="title-accent">Reimagined</span>
            </h1>
            <p className="hero-description">
              Experience the future of secure, transparent, and accessible voting. 
              Ballot Box brings trust and innovation to digital elections.
            </p>
            <div className="hero-buttons">
              <button className="cta-primary">Start Voting</button>
              <button className="cta-secondary">
                <span>Watch Demo</span>
                <div className="play-icon">▶</div>
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Secure Votes</div>
              </div>
              <div className="stat">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Uptime</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Transparent</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card card-1">
              <div className="card-header">
                <div className="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="card-content">
                <h3>Presidential Election 2024</h3>
                <div className="vote-option">
                  <div className="option-select"></div>
                  <span>Candidate A</span>
                </div>
                <div className="vote-option active">
                  <div className="option-select"></div>
                  <span>Candidate B</span>
                </div>
                <div className="vote-option">
                  <div className="option-select"></div>
                  <span>Candidate C</span>
                </div>
                <button className="cast-vote-btn">Cast Your Vote</button>
              </div>
            </div>
            <div className="floating-card card-2">
              <div className="results-chart">
                <div className="chart-bar" style={{height: '70%'}}>
                  <span>45%</span>
                </div>
                <div className="chart-bar" style={{height: '85%'}}>
                  <span>55%</span>
                </div>
              </div>
              <div className="results-label">Live Results</div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Ballot Box?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-container">
            {steps.map((step, index) => (
              <div key={index} className="step">
                <div className="step-number">0{index + 1}</div>
                <div className="step-content">
                  <h3>{step}</h3>
                  <p>Simple and straightforward process</p>
                </div>
                {index < steps.length - 1 && <div className="step-connector"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make Your Voice Heard?</h2>
            <p>Join thousands of users trusting Ballot Box for secure digital voting</p>
            <button className="cta-large">Get Started Free</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon">🗳️</div>
                <span>Ballot Box</span>
              </div>
              <p>Secure Digital Voting Platform</p>
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h4>Product</h4>
                <a href="#features">Features</a>
                <a href="#security">Security</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div className="link-group">
                <h4>Company</h4>
                <a href="#about">About</a>
                <a href="#blog">Blog</a>
                <a href="#careers">Careers</a>
              </div>
              <div className="link-group">
                <h4>Support</h4>
                <a href="#help">Help Center</a>
                <a href="#contact">Contact</a>
                <a href="#status">Status</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Ballot Box. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BallotBoxLanding;