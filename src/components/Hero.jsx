import React, { useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', query, location);
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>
      
      <div className="container hero-content">
        <h1 className="hero-title">
          Find the job that fits your <br/>
          <span className="text-gradient">lifestyle</span> and <span className="text-gradient">passion</span>
        </h1>
        <p className="hero-subtitle">
          Discover over 100,000+ remote and local jobs at top companies.
        </p>

        <form className="search-form glass-panel" onSubmit={handleSearch}>
          <div className="search-input-group">
            <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              type="text" 
              placeholder="Job title, keyword, or company" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="search-divider"></div>

          <div className="search-input-group">
            <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            <input 
              type="text" 
              placeholder="City, state, or Remote" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="search-input"
            />
          </div>

          <button type="submit" className="btn btn-primary search-submit">
            Search Jobs
          </button>
        </form>

        <div className="popular-searches">
          <span>Popular:</span>
          <button className="pill-btn">Frontend Developer</button>
          <button className="pill-btn">Product Manager</button>
          <button className="pill-btn">UI/UX Designer</button>
          <button className="pill-btn">Remote</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
