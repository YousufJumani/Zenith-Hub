import React, { useState } from 'react';

export default function Navbar({ currentHash, isAuthenticated, user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          <div className="navbar-logo-dot"></div>
          <span>ZenithHub</span>
        </a>

        <button 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${isOpen ? 'open' : ''}`}>
          <li>
            <a 
              href="#home" 
              className={`navbar-link ${currentHash === '#home' || currentHash === '' ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="#public-api" 
              className={`navbar-link ${currentHash === '#public-api' ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Market Insights
            </a>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <a 
                  href="#dashboard" 
                  className={`navbar-link ${currentHash === '#dashboard' ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  Workspace
                </a>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onLogout();
                    closeMenu();
                  }}
                  className="navbar-btn btn-outline"
                >
                  Logout ({user?.name || 'User'})
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <a 
                  href="#login" 
                  className={`navbar-link ${currentHash === '#login' ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  Login
                </a>
              </li>
              <li>
                <a 
                  href="#signup" 
                  onClick={closeMenu}
                >
                  <button className="navbar-btn">Get Started</button>
                </a>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
