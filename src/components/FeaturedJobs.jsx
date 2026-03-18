import React from 'react';
import './FeaturedJobs.css';

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'TechCorp Inc.',
    location: 'Remote, US',
    type: 'Full-time',
    salary: '$120k - $150k',
    tags: ['React', 'TypeScript', 'CSS'],
    logo: '🚀'
  },
  {
    id: 2,
    title: 'Product Designer',
    company: 'Creative Studio',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$100k - $130k',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    logo: '🎨'
  },
  {
    id: 3,
    title: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'Remote, Worldwide',
    type: 'Contract',
    salary: '$80/hr - $100/hr',
    tags: ['Node.js', 'PostgreSQL', 'AWS'],
    logo: '⚡'
  },
  {
    id: 4,
    title: 'Marketing Manager',
    company: 'GrowthHub',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$90k - $120k',
    tags: ['SEO', 'Content', 'Analytics'],
    logo: '📈'
  }
];

const FeaturedJobs = () => {
  return (
    <section className="featured-jobs-section container">
      <div className="section-header">
        <h2 className="section-title">Featured <span className="text-gradient">Jobs</span></h2>
        <a href="#jobs" className="view-all-link">View All Jobs &rarr;</a>
      </div>
      
      <div className="jobs-list">
        {jobs.map(job => (
          <div key={job.id} className="job-card glass-panel">
            <div className="job-card-header">
              <div className="job-company-logo">
                {job.logo}
              </div>
              <div className="job-basic-info">
                <h3 className="job-title">{job.title}</h3>
                <p className="job-company">{job.company} &bull; {job.location}</p>
              </div>
              <button className="job-save-btn" aria-label="Save Job">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
              </button>
            </div>
            
            <div className="job-details">
              <span className="job-detail-badge">{job.type}</span>
              <span className="job-detail-badge">{job.salary}</span>
            </div>
            
            <div className="job-tags">
              {job.tags.map(tag => (
                <span key={tag} className="job-tag">{tag}</span>
              ))}
            </div>
            
            <div className="job-card-footer">
              <span className="job-posted">Posted 2 days ago</span>
              <button className="btn btn-primary btn-sm">Apply Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedJobs;
