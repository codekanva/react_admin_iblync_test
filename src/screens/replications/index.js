import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import FilterDropdown from "../../components/filterDropdown";
import ModalComponent from "../../components/modal";
import NoData from "../../components/noData";
import PrimaryButton from "../../components/primaryButton";
import SearchInput from "../../components/searchField";
import Switch from "../../components/switch";
import Table from "../../components/table";
import { deleteReplicationById, getAllReplications, updateReplicationData } from "../../redux/reducers/replicationSlice";
import { dismissRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const Replications = () => {

  const dispatch = useDispatch();

  const data = useSelector((state) => state?.replications?.data ?? []);
  const totalItems = useSelector((state) => state.replications?.totalItems ?? 0);
  const currentPage = useSelector((state) => state.replications?.currentPage ?? 1);

  const [showDelete, setShowDelete] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [search, setSearch] = useState("")
  const [filters, setFilters] = useState("")
  const [limit, setLimit] = useState(10);
  const [deleteId, setDeleteId] = useState(-1);

  const navigate = useNavigate();

  useEffect(() => {

    return () => {
      dismissRightDrawer();
    };
  }, []);


  useEffect(() => {
    getAll()
  }, [currentPage, limit, search, filters]);

  const getAll = () => {
    dispatch(getAllReplications(currentPage, limit, search, filters, search == ''))
  }

  const onChangeSearch = (value) => {
    setSearch(value)
  };

  const onChangeFilter = (filter) => {
    const overAllFilter = [...filter]
    setFilters(overAllFilter.join(","))
  };

  const onClickSave = (data) => {
    const finalKey = {
      ...data,
      comments: data.comments || "",
    };
    dismissRightDrawer();
    // showToast(Strings.datas);
  };

  const onClickEdit = (id) => {

  };

  const onClickAddNew = (id) => {
    navigate('/main/create-replication')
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

  const onChangeStatus = (value, id) => {
    updateReplicationData(id, {
      status: value
    }, "Replication status updated successfully.").then(res => {
      getAll()
    }).catch(_err => {
      // showToast(Strings.someThingWentWrong)
    })
  };


  const onClickDelete = (id, dismissDrawer = false) => {
    if (dismissDrawer) {
      dismissRightDrawer();
    }
    setDeleteId(id)
    setShowDelete(true);
  };

  const onClickYes = () => {
    deleteReplicationById(deleteId).then(res => {
      setShowDelete(!showDelete)
      setDeleteId(-1)
      getAll()
    }).catch(_err => {
      // showToast(Strings.someThingWentWrong)
    })
  }

  return (
    <>
      <div className="header-replications-management">
        <div className="header-replications-container">
          <label className="replications-management-title">
            {Strings.replications}
          </label>
        </div>
        <div className="header-replications-right-container">
          <SearchInput onChange={onChangeSearch} />
          <FilterDropdown
            onChange={onChangeFilter}
            type={Strings.reports}
            title={Strings.filter} />
          <PrimaryButton
            title={Strings.createReplication}
            rightIcon={Assets.Icons.add_circle}
            onPress={onClickAddNew}
          />

        </div>
      </div>

      <Table
        headers={Strings.REPORTS_HEADER}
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
              destDtId,
              srcDtId,
              replicationName,
              createdBy,
              createdAt,
              status,
            } = it;
            return (
              <tr key={`${index}`}>
                {/* <td>
                  <Checkbox checked={checked} onChange={(e) => onChangeItemChecked(e.target.checked, index)} />
                </td> */}
                <td>{index + 1}</td>
                <td>
                  <img src={Strings.DATABASE_TYPE[srcDtId?.databaseType]} className="replications-image" alt={`${replicationName}_${index}`} />
                </td>
                <td>
                  <img src={Strings.DATABASE_TYPE[destDtId?.databaseType]} className="replications-image" alt={`${replicationName}_${index}`} />
                </td>
                <td>{replicationName}</td>
                <td>{`${createdBy?.firstName} ${createdBy?.lastName}`}</td>
                <td>
                  {createdAt ? moment(createdAt).format("DD MMM YYYY") : ""}
                </td>
                <td>
                  <Switch
                    value={status}
                    onChange={(value) => onChangeStatus(value, id)}
                  />
                </td>
                <td className="replications-action-button">
                  <label className="replications-edit" onClick={() => onClickEdit(id)}>
                    Edit
                  </label>
                  <label className="replications-pipe">|</label>
                  <label
                    className="replications-delete"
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
            <td colSpan={Strings.REPORTS_HEADER.length + 1}>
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
        {Strings.confirmReplicationDeletion}
      </ModalComponent>
    </>
  );
};

export default Replications;
