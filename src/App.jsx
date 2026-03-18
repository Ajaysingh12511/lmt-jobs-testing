import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import JobCategories from './components/JobCategories';
import FeaturedJobs from './components/FeaturedJobs';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <JobCategories />
        <FeaturedJobs />
      </main>
      <Footer />
    </div>
  );
}

export default App;
