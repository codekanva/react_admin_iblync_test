import React from "react";
import "./styles.scss";

const Tile = ({ label }) => {
  const tileClasses = {
    error: "error-tile",
    inprogress: "inprogress-tile",
    success: "success-tile",
    admin: "admin-tile",
    user: "user-tile",
    source: "source-tile",
    destination: "destination-tile",
  };
  return (
    <div className={`tile-container ${tileClasses[label] || ""}`}>
      <label>{label}</label>
    </div>
  );
};

export default Tile;
