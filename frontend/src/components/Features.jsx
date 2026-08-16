import React from 'react';

const FEATURE_ITEMS = [
  {
    icon: '⚡',
    title: 'High Performance',
    description: 'Instant data synchronization between modules. Enjoy 60fps glassmorphic transitions and sub-millisecond API response latency.'
  },
  {
    icon: '📊',
    title: 'Market Intelligence',
    description: 'Track, search, and filter global digital assets through real-time public data feeds. Stay informed with interactive indicators.'
  },
  {
    icon: '🔒',
    title: 'Robust Security',
    description: 'Industry-standard JWT credentials and salted password hashing on the server side protect your project data and user privacy.'
  }
];

export default function Features() {
  return (
    <section className="features-section">
      <div className="section-header">
        <span className="section-tag">Core Ecosystem</span>
        <h2 className="section-title">Designed for modern workflows.</h2>
        <p className="section-desc">
          Zenith offers a set of high-efficiency components structured to solve database management, public data consumption, and secure accounts.
        </p>
      </div>

      <div className="features-grid">
        {FEATURE_ITEMS.map((item, idx) => (
          <div key={idx} className="glass-card feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">{item.icon}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
