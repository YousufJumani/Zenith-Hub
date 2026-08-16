import React from 'react';

export default function Hero({ isAuthenticated }) {
  return (
    <section className="hero animate-fade-in">
      <div className="hero-content">
        <span className="hero-tag">Beta v1.0.0 Now Active</span>
        <h1 className="hero-title">
          Supercharge Your Workspace in <span className="gradient-text-alt">Zenith</span>
        </h1>
        <p className="hero-subtitle">
          An elegant, unified dashboard providing instant market insights, smart task orchestration, and collaborative modules in a high-fidelity interface.
        </p>
        <div className="hero-actions">
          {isAuthenticated ? (
            <a href="#dashboard">
              <button className="navbar-btn">Enter Workspace</button>
            </a>
          ) : (
            <>
              <a href="#signup">
                <button className="navbar-btn">Get Started Free</button>
              </a>
              <a href="#public-api">
                <button className="navbar-btn btn-outline">Explore Markets</button>
              </a>
            </>
          )}
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-mockup-wrapper">
          <div className="hero-shape-1"></div>
          <div className="hero-shape-2"></div>
          <div className="hero-illustration">
            <div className="mock-window-header">
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
            </div>
            <div className="mock-chart-row">
              <div className="mock-bar" style={{ height: '60%' }}></div>
              <div className="mock-bar" style={{ height: '85%' }}></div>
              <div className="mock-bar" style={{ height: '40%' }}></div>
              <div className="mock-bar" style={{ height: '95%' }}></div>
              <div className="mock-bar" style={{ height: '70%' }}></div>
            </div>
            <div className="mock-card-list">
              <div className="mock-card-item">
                <div className="mock-circle" style={{ borderColor: 'var(--accent-primary)' }}></div>
                <div className="mock-line" style={{ width: '60%' }}></div>
              </div>
              <div className="mock-card-item">
                <div className="mock-circle" style={{ borderColor: 'var(--accent-secondary)' }}></div>
                <div className="mock-line" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
