import React from "react";
import {
  IoMailOutline,
  IoPaperPlaneOutline,
  IoBriefcaseOutline,
  IoDocumentTextOutline,
  IoCalendarOutline,
  IoAlertCircleOutline,
  IoPersonAddOutline,
  IoWarningOutline,
} from "react-icons/io5";

import "./DashboardCard.css";

const DashboardCards = () => {
  return (
    <div className="dashboard-wrapper">

      {/* LEFT SECTION */}
      <div className="left-dashboard">

        {/* EMAIL CARD */}
        <div className="email-card">
          <div className="card-top">
            <div>
              <h2>Apply via Email</h2>
              <p>Track recruiter outreach in one place</p>
            </div>

            <button className="compose-btn">Compose</button>
          </div>

          <div className="email-list">

            <div className="email-item">
              <div className="left-section">
                <div className="icon-box green">
                  <IoMailOutline />
                </div>

                <div>
                  <h3>Priya Sharma</h3>
                  <p>Notion · 2h ago</p>
                </div>
              </div>

              <span className="status replied">Replied</span>
            </div>

            <div className="email-item">
              <div className="left-section">
                <div className="icon-box blue">
                  <IoMailOutline />
                </div>

                <div>
                  <h3>Rohan Mehta</h3>
                  <p>Atlassian · Opened 1h ago</p>
                </div>
              </div>

              <div className="right-actions">
                <span className="status opened">Opened</span>

                <div className="follow-up">
                  <IoPaperPlaneOutline />
                  <span>Follow up</span>
                </div>
              </div>
            </div>

            <div className="email-item">
              <div className="left-section">
                <div className="icon-box orange">
                  <IoMailOutline />
                </div>

                <div>
                  <h3>Anjali Verma</h3>
                  <p>Postman · Sent 4h ago</p>
                </div>
              </div>

              <span className="status sent">Sent</span>
            </div>

            <div className="email-item">
              <div className="left-section">
                <div className="icon-box pink">
                  <IoMailOutline />
                </div>

                <div>
                  <h3>Karan Patel</h3>
                  <p>Freshworks · 5d ago</p>
                </div>
              </div>

              <div className="right-actions">
                <span className="status no-response">No Response</span>

                <div className="follow-up">
                  <IoPaperPlaneOutline />
                  <span>Follow up</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ACTION REQUIRED CARD */}
        <div className="action-card">

          <div className="action-heading">
            <h2>Action Required</h2>
            <p>5 things need your attention</p>
          </div>

          <div className="action-list">

            <div className="action-item">
              <div className="action-left">
                <div className="small-icon orange-light">
                  <IoDocumentTextOutline />
                </div>

                <h3>Resume outdated (45 days)</h3>
              </div>

              <button className="action-btn">Update</button>
            </div>

            <div className="action-item">
              <div className="action-left">
                <div className="small-icon pink-light">
                  <IoCalendarOutline />
                </div>

                <h3>3 jobs closing today</h3>
              </div>

              <button className="action-btn">View</button>
            </div>

            <div className="action-item">
              <div className="action-left">
                <div className="small-icon blue-light">
                  <IoAlertCircleOutline />
                </div>

                <h3>HR follow-up pending (2)</h3>
              </div>

              <button className="action-btn">Reply</button>
            </div>

            <div className="action-item">
              <div className="action-left">
                <div className="small-icon orange-light">
                  <IoPersonAddOutline />
                </div>

                <h3>Profile incomplete</h3>
              </div>

              <button className="action-btn">Complete</button>
            </div>

            <div className="action-item">
              <div className="action-left">
                <div className="small-icon green-light">
                  <IoWarningOutline />
                </div>

                <h3>Interview tomorrow 10:30 AM</h3>
              </div>

              <button className="action-btn">Prep</button>
            </div>

          </div>
        </div>
      </div>

      {/* RIGHT CARD */}
      <div className="auto-apply-card">

        <div className="auto-top">
          <div className="auto-heading">
            <div className="briefcase-box">
              <IoBriefcaseOutline />
            </div>

            <div>
              <h2>AI Auto Apply</h2>
              <p>Smart matching engine</p>
            </div>
          </div>

          <div className="toggle-switch active">
            <div className="toggle-circle"></div>
          </div>
        </div>

        <div className="applying-tag">
           Applying to matching jobs...
        </div>

        <div className="details-grid">

          <div className="detail-box">
            <span>ROLE</span>
            <h3>Frontend Engineer</h3>
          </div>

          <div className="detail-box">
            <span>EXPERIENCE</span>
            <h3>3-5 yrs</h3>
          </div>

          <div className="detail-box">
            <span>SALARY</span>
            <h3>₹25 LPA+</h3>
          </div>

          <div className="detail-box">
            <span>LOCATION</span>
            <h3>Remote, Bengaluru</h3>
          </div>

        </div>

        <button className="configure-btn">
          Configure preferences
        </button>

      </div>
    </div>
  );
};

export default DashboardCards;