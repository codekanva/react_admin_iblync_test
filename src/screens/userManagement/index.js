import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Assets from "../../assets";
import AddNewUser from "../../components/addNewUser";
import FilterDropdown from "../../components/filterDropdown";
import ModalComponent from "../../components/modal";
import NoData from "../../components/noData";
import PrimaryButton from "../../components/primaryButton";
import SearchInput from "../../components/searchField";
import Switch from "../../components/switch";
import Table from "../../components/table";
import Tile from "../../components/tiles";
import { createUserData, deleteUserById, getAllUserData, saveCurrentPage, updateUserData } from "../../redux/reducers/userSlice";
import { dismissRightDrawer, getUserId, openRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const UserManagement = () => {

  const data = useSelector((state) => state.user?.data ?? []);
  const totalItems = useSelector((state) => state.user?.totalItems ?? 0);
  const currentPage = useSelector((state) => state.user?.currentPage ?? 1);
  const [showDelete, setShowDelete] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [deleteId, setDeleteId] = useState(-1);
  const dispatch = useDispatch();

  useEffect(() => {

    return () => {
      dismissRightDrawer();
    };
  }, []);

  const [search, setSearch] = useState("")
  const [roles, setRoles] = useState("")
  const [status, setStatus] = useState("")
  const [limit, setLimit] = useState(10)

  useEffect(() => {
    getAll()
  }, [currentPage, limit, search, roles, status])

  const getAll = () => {
    dispatch(getAllUserData(currentPage, limit, search, status, roles, search == ''))
  }

  const onChangeSearch = (value) => {
    setSearch(value)
  };

  const onChangeFilter = (filter) => {
    const overAllFilter = [...filter]

    const role = overAllFilter.filter(it => it == 'admin' || it == 'user').map(it => `${it}`.charAt(0).toUpperCase() + it.slice(1));
    const status = overAllFilter.filter(it => it == 'active' || it == 'inactive').map(it => it == 'active' ? true : false);

    setRoles(role.join(","))
    setStatus(status.join(","))
  };

  const onClickDelete = (id, dismissDrawer = false) => {
    if (dismissDrawer) {
      dismissRightDrawer();
    }
    setDeleteId(id)
    setShowDelete(true);
  };

  const onClickYes = () => {
    deleteUserById(deleteId).then(res => {
      setShowDelete(!showDelete)
      setDeleteId(-1)
      getAll()
    }).catch(_err => {
      // showToast(Strings.someThingWentWrong)
    })
  }

  const onClickAddNew = () => {
    openRightDrawer({
      title: Strings.addUser,
      children: (
        <AddNewUser
          onClickSave={(data) => {
            createUser(data)
          }} />
      ),
    });
  };

  const onChangeStatus = (value, id) => {
    updateUserData(id, {
      status: value
    }, "User Status updated successfully.").then(res => {
      getAll()
    }).catch(_err => {
      // showToast(Strings.someThingWentWrong)
    })
  };

  const onClickEdit = (it) => {
    openRightDrawer({
      title: Strings.editUser,
      children: (
        <AddNewUser
          isEdit={true}
          data={it}
          onClickDelete={() => onClickDelete(it?.id, true)}
          onClickSave={(id, data) => {
            updateUser(id, data)
          }}
        />
      ),
    });
  };


  const updateUser = (id, data) => {
    dismissRightDrawer()
    updateUserData(id, data, "User data updated successfully.").then(_res => {
      getAll()
    }).catch(_err => { })
  }



  const createUser = (data) => {
    dismissRightDrawer()
    createUserData(data).then(_res => {
      getAll()
    }).catch(_err => { })
  }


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

  return (
    <>
      <div className="header-user-management">
        <label className="user-management-title">
          {Strings.userManagement}
        </label>
        <div className="header-user-right-container">
          <SearchInput onChange={onChangeSearch} />

          <FilterDropdown onChange={onChangeFilter} />

          <PrimaryButton
            title={Strings.addUser}
            rightIcon={Assets.Icons.add_circle}
            onPress={onClickAddNew}
          />
        </div>
      </div>

      <Table
        headers={Strings.USER_HEADER}
        totalCounts={totalItems}
        currentPage={currentPage}
        selectedAll={selectAll}
        hasData={data.length > 0}
        onPageChange={(page) => {
          dispatch(saveCurrentPage(page))
        }}
        onChangeLimit={(e) => {
          setLimit(e)
        }}
        onSelectAll={(value) => onSelectAll(value)}
      >
        {data.length > 0 ? (
          data.map((it, index) => {
            const {
              id,
              firstName,
              lastName,
              emailId,
              accessRolePermission: { role },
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
                <td>{`${firstName} ${lastName}`}</td>
                <td>{emailId}</td>
                <td>
                  <Tile label={`${role?.name}`.toLowerCase()} />
                </td>
                <td>
                  {createdAt ? moment(createdAt).format("DD MMM YYYY") : ""}
                </td>
                <td>
                  <Switch
                    value={status}
                    onChange={(value) => onChangeStatus(value, id)}
                  />
                </td>
                <td>
                  {id === getUserId() ?
                    <label className="user-edit">Logged In User</label>
                    : <div className="user-action-button">
                      <label className="user-edit" onClick={() => onClickEdit(it)}>
                        Edit
                      </label>
                      <label className="user-pipe">|</label>
                      <label
                        className="user-delete"
                        onClick={() => onClickDelete(id)}
                      >
                        Delete
                      </label>
                    </div>}
                </td>
              </tr>
            );
          })
        ) : (
          <tr>
            <td colSpan={Strings.USER_HEADER.length + 1}>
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
        {Strings.confirmUserDelete}
      </ModalComponent>
    </>
  );
};

export default UserManagement;
