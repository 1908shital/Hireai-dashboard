import React from 'react';
import './JobCard.css';

const jobsList = [
  {
    logo: "S",
    role: "Senior Frontend Engineer",
    company: "Stripe",
    match: 96,
    location: "Remote - IN",
    experience: "3-5 yrs",
    salary: "35-55 LPA",
    tags: ["React", "TypeScript", "Next.js"],
    postedAt: "2h ago",
    logoBg: "#6366f1"
  },
  {
    logo: "R",
    role: "Full-Stack Developer",
    company: "Razorpay",
    match: 92,
    location: "Bengaluru",
    experience: "2-4 yrs",
    salary: "22-35 LPA",
    tags: ["Node.js", "React", "AWS"],
    postedAt: "5h ago",
    logoBg: "#00d1ff"
  },
  {
    logo: "P",
    role: "Product Designer",
    company: "PhonePe",
    match: 89,
    location: "Mumbai",
    experience: "1-3 yrs",
    salary: "18-25 LPA",
    tags: ["Figma", "UI/UX", "Prototyping"],
    postedAt: "1d ago",
    logoBg: "#5f259f"
  },
  
  {
    logo: "G",
    role: "Backend Engineer",
    company: "GoPay",
    match: 94,
    location: "Remote - IN",
    experience: "4-6 yrs",
    salary: "40-60 LPA",
    tags: ["Go", "PostgreSQL", "Docker", "Redis"],
    postedAt: "3h ago",
    logoBg: "#10b981"
  }
];

const JobCard = () => {
  return (
    <div className="cards-container">
      {jobsList.map((job, index) => (
        <div className="job-card" key={index}>
          <div className="card-header">
            <div className="header-left">
              <div className="company-logo" style={{ backgroundColor: job.logoBg }}>
                {job.logo}
              </div>
              <div className="role-info">
                <h3 className="role-title">{job.role}</h3>
                <p className="company-name">{job.company}</p>
              </div>
            </div>
            <div className="header-right">
              <div className="match-section">
                <span className="match-badge">{job.match}% match</span>
                <button className="bookmark-btn"></button>
              </div>
            </div>
          </div>

          <div className="job-details">
            <div className="detail-item"> {job.location}</div>
            <div className="detail-item"> {job.experience}</div>
            <div className="detail-item salary">₹ {job.salary}</div>
          </div>

          <div className="tags-container">
            {job.tags.map((tag, i) => (
              <span key={i} className="tag">{tag}</span>
            ))}
          </div>
            <div className="card-divider"></div> 
          <div className="card-footer">
            <span className="posted-time">{job.postedAt}</span>
            <button className="apply-btn">
              <span className="bolt"></span> Easy Apply
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobCard;
