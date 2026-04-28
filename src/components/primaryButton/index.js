import React from "react";
import "./styles.scss";

const PrimaryButton = ({
  title,
  onPress,
  leftIcon,
  rightIcon,
  className = "",
}) => {
  return (
    <div onClick={onPress} className={`primary-button ${className}`}>
      <label className="primary-button-text">{title}</label>
      {rightIcon && (
        <img alt="title" src={rightIcon} className="right-button-icon" />
      )}
    </div>
  );
};

export default PrimaryButton;
