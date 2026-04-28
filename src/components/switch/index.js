import React from "react";
import "./styles.scss";

const Switch = ({ value, onChange }) => {
  return (
    <button
      className={`toggle-switch ${value ? "on" : "off"}`}
      onClick={() => onChange(!value)}
    >
      <div className="slider"></div>
    </button>
  );
};

export default Switch;
