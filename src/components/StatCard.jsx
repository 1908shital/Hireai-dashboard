
import React from 'react';
import { IoBriefcaseOutline, IoSendOutline, IoChevronForward } from "react-icons/io5";
import '../components/LatestjobCard.css';


const StatCard = ({ item }) => {
  return (
    <div className="stat-card">
      <div className="card-header">
        <div className="icon-wrapper">
          {item.iconType === "briefcase" ? (
            <IoBriefcaseOutline size={22} />
          ) : (
            <IoSendOutline size={22} />
          )}
        </div>

        <span className="badge">{item.badge}</span>
      </div>

      <div className="card-body">
        <p className="card-label">{item.title}</p>
        <h2 className="card-value">
          {item.value} <span className="sub-text">{item.subText}</span>
        </h2>
      </div>

      <button className="view-details-btn">
        View details <IoChevronForward className="arrow-icon" />
      </button>
    </div>
  );
};
export default StatCard;