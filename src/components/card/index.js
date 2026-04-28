import React from "react";
import "./styles.scss";

const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-white rounded-2xl shadow-md w-100 card-container ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
