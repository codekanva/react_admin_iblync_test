import React from "react";
import FormErrorMessage from "../formErrorMessage";
import "./styles.scss";

const TextArea = ({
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
  label,
  onChange
}) => {
  const hasError = error !== undefined;

  return (
    <div className={`${className}`}>
      <label className="textarea-label">{label}</label>
      <div className={`textarea-field-container ${hasError && `error-field`}`}>
        <div className="textarea-first-container">
          {leftIcon && (
            <img
              className="textarea-left-icon"
              src={leftIcon}
              alt={`leftIcon-${name}`}
            />
          )}
          <textarea
            type={type}
            name={name}
            defaultValue={value ?? ""}
            {...register}
            disabled={disabled}
            autoComplete="new-password"
            className={`textarea-field`}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>

      <div>
        <FormErrorMessage error={error} messages={messages} />
      </div>
    </div>
  );
};

export default TextArea;
