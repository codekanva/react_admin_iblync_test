import React from "react";
import "./styles.scss";

const Badge = ({ label, type = 'outline' }) => {
  const badgeClasses = {
    error: "error-badge",
    inprogress: "inprogress-badge",
    success: "success-badge",
  };
  return (
    <div className={`badge-container ${badgeClasses[label]} ${type}`}>
      <label>{label}</label>
    </div>
  );
};

export default Badge;
