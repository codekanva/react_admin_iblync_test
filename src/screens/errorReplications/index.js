import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import ModalComponent from "../../components/modal";
import NoData from "../../components/noData";
import SearchInput from "../../components/searchField";
import StackTraceView from "../../components/stackTraceView";
import Table from "../../components/table";
import { saveData } from "../../redux/reducers/errorReplicationSlice";
import { getAllReplications } from "../../redux/reducers/replicationSlice";
import { dismissRightDrawer, openRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const ErrorReplications = () => {

  const dispatch = useDispatch();

  const data = useSelector((state) => state?.errorReplications?.data ?? []);
  const totalItems = useSelector((state) => state.errorReplications?.totalItems ?? 0);
  const currentPage = useSelector((state) => state.errorReplications?.currentPage ?? 1);

  const [showDelete, setShowDelete] = useState(false);
  const [showPauseReplication, setShowPauseReplication] = useState(false);
  const [reloadReplication, setReloadReplication] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [search, setSearch] = useState("")
  const [filters, setFilters] = useState("")
  const [limit, setLimit] = useState(10);
  const [deleteId, setDeleteId] = useState(-1);

  const navigate = useNavigate();

  useEffect(() => {

    dispatch(saveData([
      {
        replicationName: 'Test',
        createdBy: {
          firstName: "User",
          lastName: 'H'
        },
        createdAt: "2025-04-13T01:15:57.577"
      }
    ]))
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
    setShowPauseReplication(true)
  };



  const onClickDelete = (id, dismissDrawer = false) => {
    if (dismissDrawer) {
      dismissRightDrawer();
    }
    setDeleteId(id)
    setShowDelete(true);
  };

  const onClickYes = () => {
    setShowDelete(false);
  }

  const onClickViewStackTrace = () => {
    openRightDrawer({
      title: Strings.deatils,
      children: (
        <StackTraceView />
      ),
    });
  }

  const onClickReload = () => {
    setReloadReplication(true)
  }

  return (
    <>
      <div className="header-replications-management">
        <div className="header-replications-container">
          <label className="replications-management-title">
            {Strings.errorReplications}
          </label>
        </div>
        <div className="header-replications-right-container">
          <SearchInput onChange={onChangeSearch} />
        </div>
      </div>

      <Table
        headers={Strings.ERROR_REPLICATION_HEADER}
        totalCounts={totalItems}
        currentPage={currentPage}
        selectedAll={selectAll}
        hasData={data.length > 0}
        onPageChange={(page) => { }}
      >
        {data.length > 0 ? (
          data.map((it, index) => {
            const {
              id,
              destDtId,
              srcDtId,
              stack,
              replicationName,
              createdBy,
              createdAt,
              status,
            } = it;
            return (
              <tr key={`${index}`}>
                <td>{index + 1}</td>
                <td>{replicationName}</td>
                <td className="view-replication" onClick={() => onClickViewStackTrace()}>View</td>
                <td>Failed</td>
                <td>{`${createdBy?.firstName ?? ''} ${createdBy?.lastName ?? ''}`}</td>
                <td>
                  {createdAt ? moment(createdAt).format("DD MMM YYYY") : ""}
                </td>
                <td className="replications-action-button">
                  <img
                    src={Assets.Icons.primary_reload}
                    onClick={() => onClickReload()}
                    className="action-icons" />
                  <label className="replications-pipe">|</label>
                  <img
                    src={Assets.Icons.pause}
                    className="action-icons" />
                  <label className="replications-pipe">|</label>
                  <img
                    className="action-icons"
                    src={Assets.Icons.delete} />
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

      <ModalComponent
        show={showPauseReplication}
        label={Strings.pauseReplication}
        isPrimary={true}
        onClickPrimary={() => { setShowPauseReplication(false) }}
        onClickSecondary={() => {
          setShowPauseReplication(false)
        }}
      >
        {Strings.confirmPauseReplication}
      </ModalComponent>

      {/* <CustomModalComponent
        show={reloadReplication}>
        <label>Error Filed: Destination</label>

      </CustomModalComponent> */}
    </>
  );
};

export default ErrorReplications;
