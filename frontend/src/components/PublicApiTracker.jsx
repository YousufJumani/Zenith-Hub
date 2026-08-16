import React, { useState, useEffect } from 'react';

export default function PublicApiTracker() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [marketFilter, setMarketFilter] = useState('all'); // 'all', 'gaining', 'losing'
  const [simulatedOffline, setSimulatedOffline] = useState(false);

  const fetchMarketData = async (forceFail = false) => {
    setLoading(true);
    setError(null);
    try {
      if (forceFail || simulatedOffline) {
        throw new Error('Network request failed. Please check your internet connection.');
      }
      
      const response = await fetch('https://api.coinlore.net/api/tickers/?limit=30');
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: Failed to fetch market records.`);
      }
      const json = await response.json();
      setCoins(json.data || []);
    } catch (err) {
      setError(err.message || 'Something went wrong while retrieving records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();
  }, [simulatedOffline]);

  // Handle Search & Performance Filtering
  const filteredCoins = coins.filter(coin => {
    const matchesSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          coin.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    
    const pctChange = parseFloat(coin.percent_change_24h || 0);
    let matchesFilter = true;
    if (marketFilter === 'gaining') {
      matchesFilter = pctChange > 0;
    } else if (marketFilter === 'losing') {
      matchesFilter = pctChange < 0;
    }
    
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="api-section animate-fade-in">
      <div className="section-header">
        <span className="section-tag">Public API Feed</span>
        <h2 className="section-title">Cryptocurrency Market Insights</h2>
        <p className="section-desc">
          Live stream digital assets consumed from the Coinlore public API. Search coins, filter by 24h gainers/losers, and test the offline recovery states.
        </p>
      </div>

      <div className="api-controls glass-card" style={{ padding: '20px', border: '1px solid var(--border-color)', marginBottom: '32px' }}>
        <div className="search-input-wrapper">
          <svg className="search-icon-svg" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search assets by name or symbol (e.g. BTC, Solana)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select 
          className="select-filter" 
          value={marketFilter}
          onChange={(e) => setMarketFilter(e.target.value)}
        >
          <option value="all">All Market Trends</option>
          <option value="gaining">🟢 24h Gainers Only</option>
          <option value="losing">🔴 24h Losers Only</option>
        </select>

        <button 
          className={`navbar-btn ${simulatedOffline ? 'btn-outline' : ''}`}
          style={{ background: simulatedOffline ? 'rgba(239, 68, 68, 0.1)' : '', borderColor: simulatedOffline ? 'var(--accent-danger)' : '' }}
          onClick={() => setSimulatedOffline(!simulatedOffline)}
        >
          {simulatedOffline ? '🔌 Restore Connection' : '⚡ Simulate Offline'}
        </button>

        <button className="navbar-btn btn-outline btn-refresh" onClick={() => fetchMarketData()}>
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <div className="api-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="glass-card skeleton-card">
              <div style={{ display: 'flex', gap: '10px' }}>
                <div className="skeleton-pulse" style={{ width: '32px', height: '32px', borderRadius: '50%' }}></div>
                <div className="skeleton-pulse" style={{ width: '120px', height: '24px' }}></div>
              </div>
              <div className="skeleton-pulse" style={{ width: '100%', height: '28px', marginTop: '24px' }}></div>
              <div className="skeleton-pulse" style={{ width: '80%', height: '18px', marginTop: '12px' }}></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass-card error-box">
          <h3>Connection Interrupted</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
          <button className="navbar-btn" onClick={() => fetchMarketData()}>
            Retry Connection
          </button>
        </div>
      ) : filteredCoins.length === 0 ? (
        <div className="glass-card empty-state">
          <span className="empty-state-icon">🔍</span>
          <p>No cryptocurrencies match your search criteria. Try a different query.</p>
        </div>
      ) : (
        <div className="api-grid">
          {filteredCoins.map(coin => {
            const isGaining = parseFloat(coin.percent_change_24h) >= 0;
            return (
              <div key={coin.id} className="glass-card crypto-card">
                <div className="crypto-header">
                  <div className="crypto-name-row">
                    <div className="feature-icon-wrapper" style={{ width: '32px', height: '32px', borderRadius: '8px' }}>
                      <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>🪙</span>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{coin.name}</span>
                  </div>
                  <span className="crypto-symbol">{coin.symbol}</span>
                </div>

                <div className="crypto-price">
                  ${parseFloat(coin.price_usd).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                </div>

                <div className="crypto-stat">
                  <span>24h Change:</span>
                  <span className={isGaining ? 'stat-up' : 'stat-down'}>
                    {isGaining ? '▲' : '▼'} {Math.abs(parseFloat(coin.percent_change_24h))}%
                  </span>
                </div>

                <div className="crypto-stat" style={{ marginTop: '4px' }}>
                  <span>Market Cap:</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
                    ${parseFloat(coin.market_cap_usd || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
