import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import Assets from "../../assets";
import DatePickerWithIcon from "../../components/datePickerWithIcon";
import FilterDropdown from "../../components/filterDropdown";
import ModalComponent from "../../components/modal";
import NoData from "../../components/noData";
import SearchInput from "../../components/searchField";
import Switch from "../../components/switch";
import Table from "../../components/table";
import { dismissRightDrawer, showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const Reports = () => {

  const [data, setData] = useState([
    {
      id: 1,
      source: 'sqlServer',
      destination: 'couchbase',
      replicationName: "Lorem Epsum",
      createdBy: "John Doe",
      createdAt: "2024-02-02",
      status: true,
    }
  ]);

  const [totalItems, setTotalItems] = useState(81);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDelete, setShowDelete] = useState(false);
  const [selectAll, setSelectAll] = useState(false);


  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState([])
  const [removeAllFilter, setRemoveAllFilter] = useState(false)
  const [removeAllDates, setRemoveAllDates] = useState(false)

  useEffect(() => {
    return () => {
      dismissRightDrawer();
    };
  }, []);

  const onChangeSearch = (value) => {
    console.log(value);
  };

  const onChangeFilter = (filter) => {
    setStatus(filter);
  };

  const onClickDelete = (id, dismissDrawer = false) => {
    if (dismissDrawer) {
      dismissRightDrawer();
    }
    setShowDelete(true);
  };

  const onClickSave = (data) => {
    const finalKey = {
      ...data,
      comments: data.comments || "",
    };
    dismissRightDrawer();
    // showToast(Strings.datas);
  };


  const onChangeStatus = (value, index) => {
    setData((prevData) => {
      const newData = [...prevData];
      newData[index] = { ...newData[index], status: value };
      return newData;
    });
  };

  const onClickEdit = (id) => {

  };

  const onSelectAll = (value) => {
    const item = [...data];

    const mappedData = item.map(it => {
      return {
        ...it,
        checked: value
      }
    });

    setData(mappedData);
    setSelectAll(value)
  }

  const onChangeItemChecked = (value, index) => {

    const item = [...data];

    item[index] = {
      ...item[index],
      checked: value
    };

    setData(item)

    const isSelectedAll = item?.every(it => it?.checked);
    setSelectAll(isSelectedAll)
  }

  const onClickYes = () => {
    showToast(Strings.dataSourceDeletedSuccess)
    setShowDelete(!showDelete)
  }


  const onClickDateClose = () => {
    setStartDate('');
    setEndDate('');
    setRemoveAllDates(true)
    setTimeout(() => {
      setRemoveAllDates(false)
    }, 200);
  }

  const onClickStatusClose = () => {
    setStatus([]);
    setRemoveAllFilter(true)
    setTimeout(() => {
      setRemoveAllFilter(false)
    }, 200);
  }


  return (
    <>
      <div className="header-reports-management">
        <div className="header-reports-container">
          <label className="reports-management-title">
            {Strings.reports}
          </label>

          {(startDate && endDate) && <div className="reports-date-picker">
            <img src={Assets.Icons.tag} className="tag" alt="tag" />
            <label>{startDate + " - " + endDate}</label>
            <img
              src={Assets.Icons.close_grey}
              className="close-icon"
              alt="tag"
              onClick={onClickDateClose} />
          </div>}

          {status.length > 0 && <div className="reports-date-picker">
            <img
              src={Assets.Icons.tag}
              className="tag"
              alt="tag" />
            {
              status.map((it, index) => (
                <label className="label-status">{it + (index == status.length - 1 ? '' : ', ')}</label>
              ))
            }

            <img
              src={Assets.Icons.close_grey}
              className="close-icon"
              alt="tag"
              onClick={onClickStatusClose} />
          </div>}
        </div>
        <div className="header-reports-right-container">


          <DatePickerWithIcon
            removedAll={removeAllDates}
            onChange={(data) => {
              setStartDate(data?.startDate)
              setEndDate(data?.endDate)
            }} />

          <FilterDropdown
            onChange={onChangeFilter}
            type={Strings.reports}
            title={Strings.status}
            removedAll={removeAllFilter}
            icon="status" />

          <SearchInput onChange={onChangeSearch} />

          <img
            src={Assets.Icons.download}
            className="download"
            alt="download" />
        </div>
      </div>

      <Table
        headers={Strings.REPORTS_HEADER}
        totalCounts={totalItems}
        currentPage={currentPage}
        selectedAll={selectAll}
        onPageChange={(page) => setCurrentPage(page)}
        onSelectAll={(value) => onSelectAll(value)}
      >
        {data.length > 0 ? (
          data.map((it, index) => {
            const {
              id,
              source,
              destination,
              replicationName,
              createdBy,
              createdAt,
              status,
              checked
            } = it;
            return (
              <tr key={`${index}`}>
                {/* <td>
                  <Checkbox checked={checked} onChange={(e) => onChangeItemChecked(e.target.checked, index)} />
                </td> */}
                <td>{index + 1}</td>
                <td>
                  <img src={Strings.DATABASE_TYPE[source]} className="reports-image" alt={`${replicationName}_${index}`} />
                </td>
                <td>
                  <img src={Strings.DATABASE_TYPE[destination]} className="reports-image" alt={`${replicationName}_${index}`} />
                </td>
                <td>{replicationName}</td>
                <td>{createdBy}</td>
                <td>
                  {createdAt ? moment(createdAt).format("DD MMM YYYY") : ""}
                </td>
                <td>
                  <Switch
                    value={status}
                    onChange={(value) => onChangeStatus(value, index)}
                  />
                </td>
                <td className="reports-action-button">
                  <label className="reports-edit" onClick={() => onClickEdit(id)}>
                    Edit
                  </label>
                </td>
              </tr>
            );
          })
        ) : (
          <td colSpan={Strings.REPORTS_HEADER.length + 1}>
            <NoData />
          </td>
        )}
      </Table>

      <ModalComponent
        show={showDelete}
        label={Strings.delete_question_mark}
        onClickPrimary={() => onClickYes()}
        onClickSecondary={() => setShowDelete(!showDelete)}
      >
        {Strings.confirmDataSourceDelete}
      </ModalComponent>
    </>
  );
};

export default Reports;
