import SelectComponent from "react-select";
import "../inputField/styles.scss";
import CustomOption from "./CustomOption";
import CustomSingleValue from "./CustomSingleValue";
import "./styles.scss";

const Select = ({
  name,
  options,
  value,
  onChange,
  height = "45px",
  error,
  messages,
  register,
  borderGreen,
  leftIcon,
  countryIcon,
  placeholder,
  hidePlaceholder,
  disabled = false,
  handleColorChange,
  searchIcon,
  onClickEdit,
  onClickDelete,
  disableButtons = false,
  isClearable = true,
  disableBorder = false,
  hasImage = false,
  label,
  className = "",
  width,
}) => {
  const customStyles = {
    option: (provided, state) => {
      const options = state.options;
      const isLastItem =
        options[options.length - 1]?.value === state.data.value;

      return {
        ...provided,
        backgroundColor: "transparent",
        color: "#000000",
        cursor: "pointer",
        fontFamily: "Gilroy",
        fontSize: "14px",
        height: hasImage ? "60px" : "45px",
        padding: "10px",
        outline: "none",
        borderBottom:
          options.length > 1 && !isLastItem ? "1px solid #dedede" : "0px",
      };
    },
    control: (provided, state) => ({
      ...provided,
      fontSize: "14px",
      height: hasImage ? "60px" : height,
      fontFamily: "Gilroy",
      padding: "0 5px",
      borderWidth: "1px",
      borderColor: error ? "red" : "#ced4da",
      outline: "none",
      "&:hover": {
        borderColor: "#ced4da",
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "#6c757d",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "#000000",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: "#6C757D",
    }),
  };
  return (
    <div className={`select-container ${className}`} style={{
      width: width
    }}>
      {label && <label className="dropdown-label">{label}</label>}
      <SelectComponent
        options={options}
        placeholder={placeholder}
        isClearable={isClearable}
        styles={customStyles}
        className={`select-component ${error && "error-select"} ${disabled && 'disabled-select-field'}`}
        value={value}
        isDisabled={disabled}
        onChange={onChange}
        name={name}
        components={
          hasImage
            ? {
              SingleValue: CustomSingleValue,
              Option: CustomOption,
            }
            : undefined
        }
      />
    </div>
  );
};

export default Select;
