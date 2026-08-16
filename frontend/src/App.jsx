import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import PublicApiTracker from './components/PublicApiTracker';
import AuthForm from './components/AuthForm';
import CrudDashboard from './components/CrudDashboard';
import './App.css';

const BACKEND_URL = 'http://localhost:5000';

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#home');
  const [token, setToken] = useState(localStorage.getItem('zenith_token'));
  const [user, setUser] = useState(null);

  // Parse token on mount and whenever it changes
  useEffect(() => {
    if (token) {
      try {
        const payloadBase64 = token.split('.')[1];
        const decodedPayload = JSON.parse(atob(payloadBase64));
        // Check if token expired
        if (decodedPayload.exp && decodedPayload.exp * 1000 < Date.now()) {
          handleLogout();
        } else {
          setUser(decodedPayload);
        }
      } catch (e) {
        console.error('Failed to parse session token', e);
        handleLogout();
      }
    } else {
      setUser(null);
    }
  }, [token]);

  // Sync hash routing state
  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash || '#home';
      setHash(currentHash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Route Guard / Redirect logic
  useEffect(() => {
    const isAuth = !!token;
    if (hash === '#dashboard' && !isAuth) {
      window.location.hash = '#login';
    } else if ((hash === '#login' || hash === '#signup') && isAuth) {
      window.location.hash = '#dashboard';
    }
  }, [hash, token]);

  const handleAuthSuccess = (newToken, authUser) => {
    localStorage.setItem('zenith_token', newToken);
    setToken(newToken);
    setUser(authUser);
    window.location.hash = '#dashboard';
  };

  const handleLogout = () => {
    localStorage.removeItem('zenith_token');
    setToken(null);
    setUser(null);
    window.location.hash = '#home';
  };

  // Render subpage content based on current route hash
  const renderContent = () => {
    switch (hash) {
      case '#public-api':
        return <PublicApiTracker />;
      case '#login':
        return (
          <AuthForm 
            initialMode="login" 
            onAuthSuccess={handleAuthSuccess} 
            backendUrl={BACKEND_URL} 
          />
        );
      case '#signup':
        return (
          <AuthForm 
            initialMode="signup" 
            onAuthSuccess={handleAuthSuccess} 
            backendUrl={BACKEND_URL} 
          />
        );
      case '#dashboard':
        return token ? (
          <CrudDashboard 
            token={token} 
            backendUrl={BACKEND_URL} 
          />
        ) : null;
      case '#home':
      default:
        return (
          <>
            <Hero isAuthenticated={!!token} />
            <Features />
          </>
        );
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        currentHash={hash} 
        isAuthenticated={!!token} 
        user={user} 
        onLogout={handleLogout} 
      />
      <main className="main-content">
        {renderContent()}
      </main>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="navbar-logo-dot"></div>
            <span>Zenith Hub</span>
          </div>
          <div className="footer-credit">
            © {new Date().getFullYear()} Zenith Corporation. Built for responsive web standards.
          </div>
        </div>
      </footer>
    </div>
  );
}
