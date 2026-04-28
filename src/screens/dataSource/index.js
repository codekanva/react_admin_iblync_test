import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Assets from "../../assets";
import AddNewDataSource from "../../components/addNewDataSource";
import FilterDropdown from "../../components/filterDropdown";
import ModalComponent from "../../components/modal";
import NoData from "../../components/noData";
import PrimaryButton from "../../components/primaryButton";
import SearchInput from "../../components/searchField";
import Switch from "../../components/switch";
import Table from "../../components/table";
import { createDataSourceData, deleteDataSourceById, getAllDataSourceData, updateDataSourceData } from "../../redux/reducers/dataSourceSlice";
import { dismissRightDrawer, openRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const DataSource = () => {


  const data = useSelector((state) => state.datasource?.data ?? []);
  const totalItems = useSelector((state) => state.datasource?.totalItems ?? 0);
  const currentPage = useSelector((state) => state.datasource?.currentPage ?? 1);
  const [showDelete, setShowDelete] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [deleteId, setDeleteId] = useState(-1);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("")
  const [filters, setFilters] = useState("")
  const [limit, setLimit] = useState(10)


  useEffect(() => {
    return () => {
      dismissRightDrawer();
    };
  }, []);

  useEffect(() => {
    getAll()
  }, [currentPage, limit, search, filters])

  const getAll = () => {
    dispatch(getAllDataSourceData(currentPage, limit, search, filters, search == ''))
  }

  const onChangeSearch = (value) => {
    setSearch(value)
  };

  const onChangeFilter = (filter) => {
    const overAllFilter = [...filter]
    setFilters(overAllFilter.join(","))
  };


  const onClickDelete = (id, dismissDrawer = false) => {
    if (dismissDrawer) {
      dismissRightDrawer();
    }
    setDeleteId(id)
    setShowDelete(true);
  };

  const onClickYes = () => {
    deleteDataSourceById(deleteId).then(res => {
      setShowDelete(!showDelete)
      setDeleteId(-1)
      getAll()
    }).catch(_err => {
      // showToast(Strings.someThingWentWrong)
    })
  }

  const onClickAddNew = () => {
    openRightDrawer({
      title: Strings.addNewDataSource,
      children: (
        <AddNewDataSource onClickSave={(data) => {
          createDataSource(data)
        }} />
      ),
    });
  };


  const createDataSource = (data) => {
    createDataSourceData(data).then(_res => {
      dismissRightDrawer()
      getAll()
    }).catch(_err => { })
  }


  const updateDatasource = (id, data) => {
    dismissRightDrawer()
    updateDataSourceData(id, data, "Datasource updated successfully.").then(_res => {
      getAll()
    }).catch(_err => { })
  }



  const onChangeStatus = (value, id) => {
    updateDataSourceData(id, {
      status: value
    }, "Datasource status updated successfully.").then(res => {
      getAll()
    }).catch(_err => {
      // showToast(Strings.someThingWentWrong)
    })
  };

  const onClickEdit = (it) => {
    openRightDrawer({
      title: Strings.editNewDataSource,
      children: (
        <AddNewDataSource
          isEdit={true}
          data={it}
          onClickDelete={() => onClickDelete(it?.id, true)}
          onClickSave={(id, data) => {
            updateDatasource(id, data)
          }}
        />
      ),
    });
  };

  const onSelectAll = (value) => {
    const item = [...data];

    const mappedData = item.map(it => {
      return {
        ...it,
        checked: value
      }
    });

    // setData(mappedData);
    setSelectAll(value)
  }

  const onChangeItemChecked = (value, index) => {

    const item = [...data];

    item[index] = {
      ...item[index],
      checked: value
    };

    // setData(item)

    const isSelectedAll = item?.every(it => it?.checked);
    setSelectAll(isSelectedAll)
  }

  const onClickURL = async (url) => {
    window.open(url, '_blank')
  }


  return (
    <>
      <div className="header-datasource-management">
        <label className="datasource-management-title">
          {Strings.dataSource}
        </label>
        <div className="header-datasource-right-container">
          <SearchInput onChange={onChangeSearch} />

          <FilterDropdown onChange={onChangeFilter} type={Strings.dataSourceType} />

          <PrimaryButton
            title={Strings.addSourceDestination}
            rightIcon={Assets.Icons.add_circle}
            onPress={onClickAddNew}
          />
        </div>
      </div>

      <Table
        headers={Strings.DATA_SOURCE_HEADER}
        totalCounts={totalItems}
        currentPage={currentPage}
        selectedAll={selectAll}
        hasData={data.length > 0}
        onPageChange={(page) => { }}
        onSelectAll={(value) => onSelectAll(value)}
      >
        {data.length > 0 ? (
          data.map((it, index) => {
            const {
              id,
              datasourceName,
              databaseName,
              bucketName,
              databaseType,
              hostName,
              port,
              description,
              createdAt,
              status,
              checked,
              url,
              bucket,
              serviceAccount

            } = it;

            const serviceAccountJson = serviceAccount
              ? JSON.parse(serviceAccount)
              : {};

            const displayName =
              databaseName || bucketName || bucket || serviceAccountJson?.project_id || "-";


            return (
              <tr key={`${index}`}>
                {/* <td>
                  <Checkbox checked={checked} onChange={(e) => onChangeItemChecked(e.target.checked, index)} />
                </td> */}
                <td>{index + 1}</td>
                <td>{datasourceName}</td>
                <td>
                  <img src={Strings.DATABASE_TYPE[databaseType]} className="datasource-image" alt={`${databaseName}_${index}`} />
                </td>
                <td>
                  {displayName}
                </td>
                <td>
                  {hostName || (
                    <label
                      className="url"
                      onClick={() =>
                        onClickURL(
                          databaseType === "bigQuery"
                            ? "https://cloud.google.com/bigquery?hl=en"
                            : url
                        )
                      }
                    >
                      URL
                    </label>
                  )}
                </td>

                <td>{port || '-'}</td>
                <td>{(description != "" && description != null) ? description : '-'}</td>
                <td>
                  {createdAt ? moment(createdAt).format("DD MMM YYYY") : ""}
                </td>
                <td>
                  <Switch
                    value={status}
                    onChange={(value) => onChangeStatus(value, id)}
                  />
                </td>
                <td className="datasource-action-button">
                  <label className="datasource-edit" onClick={() => onClickEdit(it)}>
                    Edit
                  </label>
                  <label className="datasource-pipe">|</label>
                  <label
                    className="datasource-delete"
                    onClick={() => onClickDelete(id)}
                  >
                    Delete
                  </label>
                </td>
              </tr>
            );
          })
        ) : (
          <tr>
            <td colSpan={Strings.DATA_SOURCE_HEADER.length + 1}>
              <NoData />
            </td>
          </tr>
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

export default DataSource;
