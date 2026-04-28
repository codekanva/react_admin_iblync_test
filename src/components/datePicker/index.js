import React from "react";
import ReactDatePicker from "react-datepicker";
import "./styles.scss";

const DatePicker = (props) => {
  const {
    value,
    placeholderText,
    onChange,
    label,
    disabled = false,
    maxDate = null,
    minDate = null,
    error,
    className = "",
  } = props;

  return (
    <div>
      <label className="date-label">{label}</label>
      <div className={`date-picker-container ${className}`}>
        <ReactDatePicker
          value={value}
          selected={value ? new Date(value) : null}
          disabled={disabled}
          maxDate={maxDate}
          minDate={minDate}
          dropdownMode="select"
          className={`${
            error ? `error-date-picker-container` : `date-picker-input`
          } ${disabled && "disabledInput"}`}
          placeholderText={placeholderText}
          dateFormat={"dd MMM YYYY"}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default DatePicker;
