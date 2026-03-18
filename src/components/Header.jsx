import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass-panel">
      <div className="container header-content">
        <a href="/" className="logo">
          <span className="logo-icon">✨</span>
          <span className="logo-text text-gradient">LuminJob</span>
        </a>
        
        <nav className="desktop-nav">
          <a href="#jobs" className="nav-link">Find Jobs</a>
          <a href="#companies" className="nav-link">Companies</a>
          <a href="#salaries" className="nav-link">Salaries</a>
          <a href="#about" className="nav-link">About</a>
        </nav>

        <div className="header-actions">
          <button className="btn btn-outline login-btn">Log In</button>
          <button className="btn btn-primary">Sign Up</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
