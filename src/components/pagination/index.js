import React, { useEffect, useState } from "react";
import Assets from "../../assets";
import Select from "../../components/select";
import { showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const Pagination = ({ totalCounts = 0, currentPage = 0, onPageChange, onChangeLimit }) => {
  const [count, setCount] = useState(10);
  const totalPages = Math.ceil(totalCounts / count);
  const visiblePages = 5;
  const [pages, setPages] = useState([]);
  const [goTo, setGoTo] = useState("");
  const countPerPage = [
    {
      label: "10 / page",
      value: 10,
    },
    {
      label: "20 / page",
      value: 20,
    },
    {
      label: "30 / page",
      value: 30,
    },
  ];
  const [selectedCountPerPage, setSelectedCountPerPage] = useState(
    countPerPage[0]
  );

  useEffect(() => {
    if (totalCounts > 0 && currentPage > 0) {
      const data = getPageNumbers();
      setPages(data);
    }
  }, [totalPages, totalCounts, currentPage]);

  const getPageNumbers = () => {
    let pages = [];

    if (totalPages <= visiblePages + 2) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, "...", totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        ];
      } else {
        pages = [
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        ];
      }
    }

    return pages;
  };

  const onChangePagePer = (e) => {
    setSelectedCountPerPage(e);
    setCount(e.value);
    onChangeLimit(e.value);
    const total = Math.ceil(totalCounts / parseInt(e.value));
    // setTotalPages(total);
    if (total < currentPage) {
      onPageChange(total);
    }
  };

  const handleGoToChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 3);
    setGoTo(val);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      if (parseInt(goTo) <= 0 || parseInt(goTo) > totalPages) {
        showToast(Strings.invalid_page, Strings.error);
      } else {
        onPageChange(parseInt(goTo));
      }
    }
  };

  const onClickPage = (page) => {
    if (page !== '...') {
      onPageChange(parseInt(page));
    }
  }

  if (totalCounts <= 0 && currentPage <= 0) {
    return null;
  }

  return (
    <div className="pagination-container">
      <label>{`Total ${totalCounts} items`}</label>

      <div className="pagination-arrow-container">
        <div
          className={`arrow-container left-arrow-container ${currentPage === 1 ? "disable-arrow-container" : ""
            }`}
          onClick={() => currentPage !== 1 && onPageChange(currentPage - 1)}
        >
          <img
            alt="left-arrow"
            src={Assets.Icons.left_arrow}
            width={15}
            height={15}
          />
        </div>
        {pages.map((page, index) => (
          <div
            key={`${index}`}
            onClick={() => onClickPage(page)}
            className={`page-count-container ${currentPage === page ? "active-page" : ""
              }`}
          >
            <label className="page-text">{page}</label>
          </div>
        ))}
        <div
          className={`arrow-container right-arrow-container ${currentPage === totalPages ? "disable-arrow-container" : ""
            }`}
          onClick={() =>
            currentPage !== totalPages && onPageChange(currentPage + 1)
          }
        >
          <img
            alt="right-arrow"
            src={Assets.Icons.right_arrow}
            width={15}
            height={15}
          />
        </div>
      </div>

      <Select
        options={countPerPage}
        value={selectedCountPerPage}
        isClearable={false}
        onChange={(e) => onChangePagePer(e)}
        height="30px"
      />

      <label>Go to</label>

      <input
        type="text"
        value={goTo}
        className="go-to-input"
        onChange={handleGoToChange}
        onKeyDown={handleKeyDown}
        maxLength={3}
      />
    </div>
  );
};

export default Pagination;
