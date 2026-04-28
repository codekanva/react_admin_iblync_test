import { useState } from "react";
import Assets from "../../assets";
import FormErrorMessage from "../formErrorMessage";
import "./styles.scss";

const InputField = ({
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
  onKeyDown,
}) => {
  const [inputType, setInputType] = useState(type ? type : "text");

  const toggleIsPassword = () => {
    setInputType(inputType === "password" ? "text" : "password");
  };

  const hasError = error !== undefined;

  return (
    <>
      <div
        className={`input-field-container ${className}  ${hasError && `error-field`
          }`}
      >
        <div className="input-first-container">
          {leftIcon && (
            <img
              className="input-left-icon"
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
            className={`auth-input-field`}
            placeholder={placeholder}
            onKeyDown={onKeyDown}
          />
        </div>

        {type === "password" && (
          <img
            onClick={toggleIsPassword}
            className="eye-input-icon"
            src={
              inputType === "password"
                ? Assets.Icons.eye_close
                : Assets.Icons.eye_open
            }
            alt="eye"
          />
        )}
      </div>

      <div style={{
        width: 320,
        textAlign: 'start'
      }}>
        <FormErrorMessage error={error} messages={messages} />
      </div>
    </>
  );
};

export default InputField;
