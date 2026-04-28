import React, { useState } from "react";
import Assets from "../../assets";
import FormErrorMessage from "../formErrorMessage";
import "./styles.scss";

const FormInput = ({
  type,
  placeholder,
  messages,
  error,
  name,
  disabled,
  value,
  register,
  className,
  leftIcon,
  label
}) => {
  const [inputType, setInputType] = useState(type ? type : "text");

  const toggleIsPassword = () => {
    setInputType(inputType === "password" ? "text" : "password");
  };

  const hasError = error !== undefined;

  return (
    <div className={`${className}`}>
      <div className="row">
        {label && <label className="form-label">{label}</label>}
      </div>
      <div className={`form-field-container  ${hasError && `error-field`} ${disabled && `disabled-field`}`}>
        <div className="form-first-container">
          {leftIcon && (
            <img
              className="form-left-icon"
              src={leftIcon}
              alt={`leftIcon-${name}`}
            />
          )}
          <input
            type={inputType}
            name={name}
            defaultValue={value ?? ""}
            {...register}
            disabled={disabled}
            autoComplete="new-password"
            className={`form-field ${disabled && `disabled-form-field`}`}
            placeholder={placeholder}
          />
        </div>

        {type === "password" && (
          <img
            onClick={toggleIsPassword}
            className="eye-form-icon"
            src={
              inputType === "password"
                ? Assets.Icons.eye_close_black
                : Assets.Icons.eye_open_black
            }
            alt="eye"
          />
        )}
      </div>

      <div>
        <FormErrorMessage error={error} messages={messages} />
      </div>
    </div>
  );
};

export default FormInput;
