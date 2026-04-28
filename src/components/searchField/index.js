import React, { useState } from "react";
import Assets from "../../assets";
import Strings from "../../utils/strings";
import "./styles.scss";

const SearchInput = ({
  name,
  disabled,
  value,
  register,
  className,
  onChange,
}) => {
  const [search, setSearch] = useState("");

  const onChangeText = (value) => {
    setSearch(value);
    onChange(value);
  };

  return (
    <div className="search-field-container">
      <div className={`search-container ${className}`}>
        <input
          type={"text"}
          name={name}
          defaultValue={value ?? ""}
          {...register}
          onChange={(e) => onChangeText(e.target.value)}
          disabled={disabled}
          className={`input-field`}
          placeholder={Strings.search}
        />
      </div>
      <div className="search-icon-container" onClick={() => onChange(search)}>
        <img
          className="search-input-icon"
          src={Assets.Icons.search}
          alt="search"
        />
      </div>
    </div>
  );
};

export default SearchInput;
