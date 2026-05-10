import React from 'react';
import './CreditsCard.css';

const CreditsCard = () => {
  return (
    <div className="credits-card">
      <div className="credits-header">
        <h3 className="card-title">Daily Credits</h3>
        <span className="reset-timer">RESETS IN 7H</span>
      </div>

      <div className="credits-main">
        <div className="progress-circle-container">
          <svg className="progress-svg" viewBox="0 0 100 100">
            <circle className="bg-circle" cx="50" cy="50" r="45" />
            <circle 
              className="active-circle" 
              cx="50" cy="50" r="45" 
              style={{ strokeDashoffset: 'calc(282 - (282 * 70) / 100)' }} 
            />
          </svg>
          <div className="progress-text">
            <span className="score">7/10</span>
            <span className="label">APPLIES</span>
          </div>
        </div>

        <div className="credits-info">
          <p className="credits-left-text">You have <span className="bold-text">3 credits</span> left today.</p>
          <button className="upgrade-btn">
            <span className="crown-icon"></span> Upgrade to Premium
          </button>
        </div>
      </div>

      <div className="referral-box">
        <div className="referral-header">
          <span className="gift-icon"></span>
          <div className="referral-text">
            <h4>Invite friends, earn credits</h4>
            <p>+5 credits per signup. You've earned <span className="highlight">35</span> so far.</p>
          </div>
        </div>
        <div className="referral-link-input">
          <span>hire.ai/r/shishir</span>
          <button className="copy-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreditsCard;
