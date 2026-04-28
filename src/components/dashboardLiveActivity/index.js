import React from "react";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import Badge from "../badge";
import "./styles.scss";

const DashboardLiveActivity = ({ item, index }) => {
  const navigate = useNavigate();
  const { activity, description, link, status } = item;
  return (
    <div key={`${index}`} className="live-activity-container">
      <img
        alt={`${index + 1}-live-activity`}
        src={Assets.Icons.live_activity}
        className="live-activity"
      />
      <div className="ms-2">
        <div className="activity-badge-container">
          <label className="activity-name">{activity}</label>
          <Badge label={status} />
        </div>
        <label className="activity-description mt-2">{description}</label>
        <label className="activity-link" onClick={() => navigate(link)}>
          Link to Source
        </label>
      </div>
    </div>
  );
};

export default DashboardLiveActivity;
