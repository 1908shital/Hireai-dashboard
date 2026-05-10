import React from 'react';
import './ProfileCard.css';

const ProfileCard = () => {
  const steps = [
    { id: 1, label: "Add resume", completed: true },
    { id: 2, label: "Connect LinkedIn", completed: true },
    { id: 3, label: "Add 2+ projects", completed: true },
    { id: 4, label: "Add certifications", completed: false },
    { id: 5, label: "Skill assessment", completed: false },
  ];

  return (
    <div className="profile-card">
     
      <div className="profile-header">
        <div className="header-text">
          <h3>Profile Strength</h3>
          <p>Boost visibility to recruiters</p>
        </div>
        <div className="percentage">78%</div>
      </div>

      <div className="progress-container">
        <div className="progress-bar" style={{ width: '78%' }}></div>
      </div>

      <div className="checklist">
        {steps.map((step) => (
          <div key={step.id} className={`step-item ${step.completed ? 'completed' : ''}`}>
            <span className="check-icon">
              {step.completed ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              ) : (
                <span className="circle"></span>
              )}
            </span>
            <span className="step-label">{step.label}</span>
          </div>
        ))}
      </div>

      <button className="complete-btn">
        Complete profile <span>→</span>
      </button>
    </div>
  );
};

export default ProfileCard;
