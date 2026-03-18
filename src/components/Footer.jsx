import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="/" className="logo">
            <span className="logo-icon">✨</span>
            <span className="logo-text text-gradient">LuminJob</span>
          </a>
          <p className="footer-description">
            Your premium destination for finding the best tech jobs worldwide.
          </p>
          <div className="social-links">
            <a href="#" className="social-link">𝕏</a>
            <a href="#" className="social-link">In</a>
            <a href="#" className="social-link">GH</a>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Candidates</h4>
          <a href="#" className="footer-link">Find Jobs</a>
          <a href="#" className="footer-link">Career Advice</a>
          <a href="#" className="footer-link">Salary Guide</a>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Employers</h4>
          <a href="#" className="footer-link">Post a Job</a>
          <a href="#" className="footer-link">Search Resumes</a>
          <a href="#" className="footer-link">Recruiting Solutions</a>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Company</h4>
          <a href="#" className="footer-link">About Us</a>
          <a href="#" className="footer-link">Contact</a>
          <a href="#" className="footer-link">Privacy Policy</a>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} LuminJob. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
