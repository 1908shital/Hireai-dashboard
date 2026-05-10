import React from "react";
import "./JobActivity.css";

const jobs = [
  {
    id: 1,
    letter: "C",
    title: "Network Engineer",
    company: "Cisco • Remote",
    color: "gradient-green",
  },
  {
    id: 2,
    letter: "S",
    title: "Full-Stack Engineer",
    company: "Stripe • Remote",
    color: "gradient-blue",
  },
  {
    id: 3,
    letter: "L",
    title: "Product Designer",
    company: "Linear • Remote",
    color: "gradient-purple",
  },
  {
    id: 4,
    letter: "A",
    title: "ML Engineer",
    company: "Anthropic • SF",
    color: "gradient-violet",
  },
  {
    id: 5,
    letter: "V",
    title: "Backend Engineer",
    company: "Vercel • Remote",
    color: "gradient-pink",
  },
];

const JobActivity = () => {
  return (
    <div className="activity-card">
      <div className="activity-header">
        <div className="header-left">
          <span className="live-badge">
            <span className="dot"></span>
            LIVE
          </span>

          <h2>Job Activity</h2>
        </div>

        <div className="signal-icon">◉</div>
      </div>

      <div className="scroll-wrapper">
        <div className="scroll-content">
          {[...jobs, ...jobs].map((job, index) => (
            <div className="job-item" key={index}>
              <div className={`job-logo ${job.color}`}>
                {job.letter}
              </div>

              <div className="job-info">
                <h3>{job.title}</h3>
                <p>{job.company}</p>
              </div>

              <span className="time">JUST NOW</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobActivity;