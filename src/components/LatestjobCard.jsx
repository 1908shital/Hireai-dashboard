import React from "react";
import {
  IoBriefcaseOutline,
  IoSendOutline,
  IoArrowForward,
} from "react-icons/io5";
import "./LatestjobCard.css";

const jobCards = [
  {
    id: 1,
    title: "RELEVANT JOBS",
    value: 124,
    subText: "Matching",
    badge: "12",
    iconType: "briefcase",
  },
  {
    id: 2,
    title: "APPLICATIONS",
    value: 32,
    subText: "Submitted",
    badge: "5",
    iconType: "send",
  },
  {
    id: 3,
    title: "INTERVIEWS",
    value: 18,
    subText: "Scheduled",
    badge: "8",
    iconType: "briefcase",
  },
  {
    id: 4,
    title: "OFFERS",
    value: 6,
    subText: "Received",
    badge: "3",
    iconType: "send",
  },
];

const LatestjobCard = () => {
  const getIcon = (type) => {
    switch (type) {
      case "briefcase":
        return <IoBriefcaseOutline size={20} />;
      case "send":
        return <IoSendOutline size={20} />;
      default:
        return <IoBriefcaseOutline size={20} />;
    }
  };

  return (
    <div className="cards-container">
      {jobCards.map((item) => (
        <div className="stat-card" key={item.id}>
          <div className="card-header">
            <div className="icon-wrapper">
              {getIcon(item.iconType)}
            </div>

            <div className="badge">
              ⬈ {item.badge}
            </div>
          </div>

          <div className="card-content">
            <p className="card-label">{item.title}</p>

            <div className="card-value">
              <h3>{item.value}</h3>
              <span className="sub-text">{item.subText}</span>
            </div>

            <button className="view-details-btn">
              View details <IoArrowForward />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LatestjobCard;