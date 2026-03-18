import React from 'react';
import './JobCategories.css';

const categories = [
  { icon: '💻', name: 'Engineering', count: '1,200+ Jobs' },
  { icon: '🎨', name: 'Design', count: '850+ Jobs' },
  { icon: '📈', name: 'Marketing', count: '600+ Jobs' },
  { icon: '💼', name: 'Sales', count: '930+ Jobs' },
  { icon: '📊', name: 'Data Science', count: '450+ Jobs' },
  { icon: '🛠️', name: 'Customer Support', count: '1,100+ Jobs' },
  { icon: '👤', name: 'HR & Recruiting', count: '320+ Jobs' },
  { icon: '💰', name: 'Finance', count: '410+ Jobs' }
];

const JobCategories = () => {
  return (
    <section className="categories-section container">
      <div className="section-header">
        <h2 className="section-title">Explore by <span className="text-gradient">Category</span></h2>
        <a href="#categories" className="view-all-link">View All Categories &rarr;</a>
      </div>
      
      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div key={index} className="category-card glass-panel">
            <div className="category-icon">{cat.icon}</div>
            <h3 className="category-name">{cat.name}</h3>
            <p className="category-count">{cat.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JobCategories;
