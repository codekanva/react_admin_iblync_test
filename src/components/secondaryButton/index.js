import React from "react";
import "./styles.scss";

const SecondaryButton = ({ title, onPress, className = "" }) => {
  const deleteButtonClassName = (title === `Delete` || title === `Cancel`) ? "delete-button" : "";
  const deleteButtonTextClassName =
    (title === `Delete` || title === `Cancel`) ? "delete-button-text" : "";
  return (
    <div
      onClick={onPress}
      className={`secondary-button ${className} ${deleteButtonClassName}`}
    >
      <label className={`secondary-button-text ${deleteButtonTextClassName}`}>
        {title}
      </label>
    </div>
  );
};

export default SecondaryButton;
