import * as Popover from "@radix-ui/react-popover";
import moment from "moment";
import React, { useEffect, useState } from "react";
import Assets from "../../assets";
import Colors from "../../theme/colors";
import { hexToRgb } from "../../utils";
import Strings from "../../utils/strings";
import Select from "../select";
import "./styles.scss";

const DatePickerWithIcon = ({ onChange, title = Strings.date_wise, removedAll = false }) => {

  const [isOpen, setIsOpen] = useState(false);

  const [years, setYears] = useState([]);

  const monthsArray = [
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 }
  ];

  const dates = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [valueDates, setValueDates] = useState([])


  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    const startYear = 1995;
    const endYear = new Date().getFullYear() + 20;
    const yearsArray = Array.from({ length: endYear - startYear + 1 }, (_, i) => ({
      label: startYear + i,
      value: startYear + i,
    }));
    setYears(yearsArray)

    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    onChangeYearMonth(currentYear, currentMonth + 1);

    setSelectedMonth(monthsArray[currentMonth]);

    setSelectedYear({
      label: currentYear,
      value: currentYear
    })

  }, [])

  useEffect(() => {
    if (removedAll) {
      setStartDate(null)
      setEndDate(null)
    }
  }, [removedAll])


  const onChangeYearMonth = (year, month) => {
    const dates = generateCalendarGrid(year, month);
    setValueDates(dates)
  }

  const onChangeSelectMonth = (e) => {
    setSelectedMonth(e)

    if (e?.value && selectedYear?.value) {
      onChangeYearMonth(selectedYear.value, e.value)
    }
  }

  const onChangeSelectYear = (e) => {
    setSelectedYear(e)

    if (e?.value && selectedMonth?.value) {
      onChangeYearMonth(e.value, selectedMonth.value)
    }
  }


  const generateCalendarGrid = (year, month) => {
    let calendar = [];
    let week = [];

    const firstDayOfMonth = new Date(year, month - 1, 1).getDay(); // 0 = Sunday, 1 = Monday, etc.
    const daysInMonth = new Date(year, month, 0).getDate();
    const prevMonthDays = new Date(year, month - 1, 0).getDate();

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      week.push({ day: prevMonthDays - i, month: month - 1, year: month === 1 ? year - 1 : year, isDisabled: true });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      week.push({ day, month, year, isDisabled: false });

      if (week.length === 7) {
        calendar.push(week);
        week = [];
      }
    }

    let nextMonthDay = 1;
    while (week.length < 7) {
      week.push({ day: nextMonthDay++, month: month + 1, year: month === 12 ? year + 1 : year, isDisabled: true });
    }
    calendar.push(week);

    return calendar;
  };


  const handleDateClick = (day, month, year, isDisabled) => {
    const selectedDate = { day, month, year, isDisabled };

    if (!startDate || (startDate && endDate)) {
      setStartDate(selectedDate);
      setEndDate(null);
    } else if (startDate && !endDate) {
      const startTimestamp = new Date(startDate.year, startDate.month - 1, startDate.day).getTime();
      const selectedTimestamp = new Date(year, month - 1, day).getTime();

      if (selectedTimestamp < startTimestamp) {
        setStartDate(selectedDate);
      } else {
        setEndDate(selectedDate);
        onChange({
          startDate: moment(new Date(`${startDate?.year}-${startDate?.month}-${startDate?.day}`)).format("DD MMM YYYY"),
          endDate: moment(new Date(`${year}-${month}-${day}`)).format("DD MMM YYYY"),
        })
      }
    }
  };
  const isInRange = (day, month, year) => {
    if (startDate && endDate) {
      const startTimestamp = new Date(startDate.year, startDate.month - 1, startDate.day).getTime();
      const endTimestamp = new Date(endDate.year, endDate.month - 1, endDate.day).getTime();
      const currentTimestamp = new Date(year, month - 1, day).getTime();

      return currentTimestamp > startTimestamp && currentTimestamp < endTimestamp;
    }
    return false;
  };

  const onClickRightArrow = () => {
    const nextMonth = selectedMonth?.value === 12 ? 1 : selectedMonth?.value + 1;
    const nextYear = selectedMonth?.value === 12 ? selectedYear?.value + 1 : selectedYear?.value;

    setSelectedMonth(monthsArray[nextMonth - 1])

    setSelectedYear({
      label: nextYear,
      value: nextYear
    })

    onChangeYearMonth(nextYear, nextMonth)


  }

  const onClickLeftArrow = () => {
    const prevMonth = selectedMonth?.value === 1 ? 12 : selectedMonth?.value - 1;
    const prevYear = selectedMonth?.value === 1 ? selectedYear?.value - 1 : selectedYear?.value;

    setSelectedMonth(monthsArray[prevMonth - 1])

    setSelectedYear({
      label: prevYear,
      value: prevYear
    })

    onChangeYearMonth(prevYear, prevMonth)

  }

  return (
    <Popover.Root
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
      }}
    >
      <Popover.Trigger asChild>
        <button
          className="date-button"
          style={{
            backgroundColor: isOpen
              ? hexToRgb(Colors.PRIMARY_COLOR, 0.1)
              : "transparent",
          }}
        >
          <span className="date-text">{title}</span>
          <img
            alt="date"
            src={Assets.Icons.date}
            className="date-image"
          />
        </button>
      </Popover.Trigger>
      <Popover.Content className="popover-date-content p-2 bg-white shadow-md border rounded-md">

        <div className="date-month-year-container">

          <img
            src={Assets.Icons.left_arrow}
            alt="date-left-arrow"
            className="left-arrow"
            onClick={onClickLeftArrow} />



          <Select
            height="30px"
            width={"100px"}
            placeholder={Strings.year}
            className="col-5"
            options={years}
            isClearable={false}
            value={selectedYear}
            onChange={(e) => onChangeSelectYear(e)} />

          <Select
            height="30px"
            width={"100px"}
            placeholder={Strings.month}
            className="col-5"
            options={monthsArray}
            isClearable={false}
            value={selectedMonth}
            onChange={(e) => onChangeSelectMonth(e)} />

          <img
            src={Assets.Icons.right_arrow}
            alt="date-right-arrow"
            className="right-arrow"
            onClick={onClickRightArrow} />

        </div>

        <hr />

        <div className="dates-header">
          {
            dates.map(it => (
              <label>{it}</label>
            ))
          }
        </div>
        <div className="calendar-grid">
          {valueDates.map((week, index) =>
            <div className="d-flex justi">
              {
                week.map(({ day, month, year, isDisabled }, i) => {
                  const isStartDate = startDate?.day === day && startDate?.month === month && startDate?.year === year;
                  const isEndDate = endDate?.day === day && endDate?.month === month && endDate?.year === year;
                  const isSelected = isStartDate || isEndDate;
                  return (
                    <div
                      key={`${year}-${month}-${day}`}
                      onClick={() => handleDateClick(day, month, year, isDisabled)}
                      className="day"
                      style={{
                        backgroundColor: isSelected
                          ? Colors.PRIMARY_COLOR
                          : isInRange(day, month, year)
                            ? "rgba(123, 30, 248, 0.3)"
                            : "white",
                        color: isSelected
                          ? "white"
                          : isDisabled
                            ? "#AAA"
                            : "black",
                        opacity: isDisabled ? 0.5 : 1,
                      }}
                    >
                      {day}
                    </div>
                  )
                })
              }
            </div>
          )}
        </div>

      </Popover.Content>
    </Popover.Root>
  );
};

export default DatePickerWithIcon;
