import React from "react";
import {
  IoEyeOutline,
  IoStarOutline,
  IoDocumentTextOutline,
  IoCalendarOutline,
  IoMailOpenOutline,
} from "react-icons/io5";

import "./RecentActivity.css";

const RecentActivity = () => {
  return (
    <div className="recent-card">

      <div className="recent-header">
        <h2>Recent Activity</h2>
        <p>What recruiters did with your profile</p>
      </div>

      <div className="recent-list">

        <div className="recent-item">
          <div className="activity-icon purple">
            <IoEyeOutline />
          </div>

          <div className="activity-content">
            <h3>HR at Stripe viewed your profile</h3>
            <span>5m ago</span>
          </div>
        </div>

        <div className="recent-item">
          <div className="activity-icon blue">
            <IoStarOutline />
          </div>

          <div className="activity-content">
            <h3>Application shortlisted by Razorpay</h3>
            <span>1h ago</span>
          </div>
        </div>

        <div className="recent-item">
          <div className="activity-icon violet">
            <IoDocumentTextOutline />
          </div>

          <div className="activity-content">
            <h3>Recruiter downloaded your resume</h3>
            <span>3h ago</span>
          </div>
        </div>

        <div className="recent-item">
          <div className="activity-icon cyan">
            <IoCalendarOutline />
          </div>

          <div className="activity-content">
            <h3>Interview scheduled with Linear</h3>
            <span>Yesterday</span>
          </div>
        </div>

        <div className="recent-item">
          <div className="activity-icon orange">
            <IoMailOpenOutline />
          </div>

          <div className="activity-content">
            <h3>Atlassian opened your email</h3>
            <span>Yesterday</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RecentActivity;