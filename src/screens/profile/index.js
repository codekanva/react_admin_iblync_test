import { Checkbox } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ChangePassword from "../../components/changePassword";
import { changePassword, viewProfile } from "../../redux/reducers/authSlice";
import { dismissRightDrawer, openRightDrawer, showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const Profile = () => {

  const dispatch = useDispatch();

  const userData = useSelector((state) => state.auth?.userData ?? {});

  const permissionsData = [
    { id: "dashboard", label: "Dashboard" },
    { id: "userManagement", label: "User Management" },
    { id: "dataSource", label: "Data Source" },
    { id: "replication", label: "Replication" },
    { id: "reports", label: "Reports" },
  ];

  const actions = ["create", "edit", "view", "delete"];

  useEffect(() => {
    dispatch(viewProfile())
  }, [])

  const [permissions, setPermissions] = useState(
    permissionsData.reduce((acc, item) => {
      acc[item.id] = actions.reduce((act, action) => {
        act[action] = false;
        return act;
      }, {});
      return acc;
    }, {})
  );


  const onClickChangePassword = () => {
    openRightDrawer({
      title: Strings.changePassword,
      children: <ChangePassword onClickSave={(data) => onClickSave(data)} />,
    })
  }


  const onClickSave = (data) => {
    dismissRightDrawer()
    changePassword(data).then(res => {
      showToast("Password changed successfully.")
    }).catch(_err => { })
  }
  return (
    <>
      <label className="profile-title">{Strings.myProfile}</label>

      <div>
        <div className="profile-first-container">
          <div>
            <label className="profile-label">{Strings.firstName}</label><br />
            <label className="profile-value">{userData.firstName}</label>
          </div>
          <div>
            <label className="profile-label">{Strings.lastName}</label><br />
            <label className="profile-value">{userData.lastName}</label>
          </div>
          <div>
            <label className="profile-label">{Strings.emailAddress}</label><br />
            <label className="profile-value">{userData.emailId}</label>
          </div>

          <div>
            <label className="profile-label">{Strings.password}</label><br />
            <label className="profile-value">########</label>
            <label className="profile-change" onClick={onClickChangePassword}>Change</label>
          </div>
          <div>
            <label className="profile-label">{Strings.access}</label><br />
            <label className="profile-value">{userData?.accessRolePermission?.role?.name}</label>
          </div>
        </div>


        <label className="profile-roles">{Strings.roles}</label>
        <div className="col-9 profile-table">
          <table className="profile-permission-table">
            <thead>
              <tr>
                <th className="col-2"></th>
                {actions.map((action) => (
                  <th key={action} className="col-2 profile-table-header">{action.charAt(0).toUpperCase() + action.slice(1)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {userData?.accessRolePermission?.modulePermissions?.map((item) => (
                <tr key={item.id}>
                  <td className="col-2">{item?.module.module}</td>
                  <td className="col-2">
                    <Checkbox checked={item?.canCreate} />
                  </td>
                  <td className="col-2">
                    <Checkbox checked={item?.canUpdate} />
                  </td>
                  <td className="col-2">
                    <Checkbox checked={item?.canRead} />
                  </td>
                  <td className="col-2">
                    <Checkbox checked={item?.canDelete} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Profile;
