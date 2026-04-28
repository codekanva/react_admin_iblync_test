import { useState } from "react";
import "./styles.scss";

const Radio = ({ options = [], defaultValue, onChange }) => {
  console.log(defaultValue, 'defaultValue');

  const [selected, setSelected] = useState(defaultValue);

  const handleChange = (value) => {
    setSelected(value);
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <div className="radio-container">
      {options.map((option) => (
        <label
          key={option.value}
          className={`radio-label ${selected === option.value ? "selected" : ""
            }`}
        >
          <span
            className={`radio-circle ${selected === option.value ? "active" : ""
              }`}
          >
            {/* {selected === option.value && <span className="radio-dot" />} */}
          </span>
          {option.label}
          <input
            type="radio"
            name="custom-radio"
            value={option.value}
            checked={selected === option.value}
            onChange={() => handleChange(option.value)}
            style={{ display: "none" }}
          />
        </label>
      ))}
    </div>
  );
};

export default Radio;
