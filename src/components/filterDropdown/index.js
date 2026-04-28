import * as Popover from "@radix-ui/react-popover";
import { Checkbox } from "antd";
import { useEffect, useState } from "react";
import Assets from "../../assets";
import Colors from "../../theme/colors";
import { hexToRgb } from "../../utils";
import "./styles.scss";

const FilterDropdown = ({ onChange, type = 'user', title = 'Filter', icon = 'filter', removedAll = false }) => {
  const [filters, setFilters] = useState({});


  useEffect(() => {
    switch (type?.toLowerCase()) {
      case 'user': {
        setFilters({
          admin: false,
          user: false,
          active: false,
          inactive: false,
        })
        break
      }
      case 'datasource': {
        setFilters({
          sqlServer: false,
          oracle: false,
          postgres: false,
          mySql: false,
          couchbase: false,
          restApi: false,
          amazonS3: false,
          db2: false
        })
        break;
      }
      case 'reports': {
        setFilters({
          error: false,
          inprogress: false,
          success: false,
        })
        break;
      }
    }
  }, [])

  useEffect(() => {
    if (removedAll) {
      let item = {
        ...filters
      }

      Object.keys(filters).map((it) => {
        item[it] = false
      });

      setFilters({
        ...item
      })
    }
  }, [removedAll])

  const Icons = {
    filter: Assets.Icons.filter,
    status: Assets.Icons.status,
  }

  const [isOpen, setIsOpen] = useState(false);

  const toggleFilter = (key) => {
    let data = {
      ...filters,
      [key]: !filters[key],
    };
    setFilters(data);
    const filterData = Object.keys(data).filter((it) => data[it]);
    if (onChange) onChange(filterData);
  };


  return (
    <Popover.Root
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
      }}
    >
      <Popover.Trigger asChild>
        <button
          className="filter-button"
          style={{
            backgroundColor: isOpen
              ? hexToRgb(Colors.PRIMARY_COLOR, 0.1)
              : "transparent",
          }}
        >
          <span className="filter-text">{title}</span>
          <img
            alt="filter"
            src={Icons[icon]}
            className="filter-image"
          />
        </button>
      </Popover.Trigger>
      <Popover.Content className="popover-filter-content p-2 bg-white shadow-md border rounded-md">
        {Object.keys(filters).map((key) => (
          <div key={key} className="popover-content-item">
            <label htmlFor={key} className="popover-title">
              {key}
            </label>
            <Checkbox
              id={key}
              checked={filters[key]}
              onChange={() => toggleFilter(key)}
              style={{ color: filters[key] ? "red" : "green " }}
            />
          </div>
        ))}
      </Popover.Content>
    </Popover.Root>
  );
};

export default FilterDropdown;
