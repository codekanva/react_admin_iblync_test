import React from "react";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import { openRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import NotificationList from "../notificationList";
import "./styles.scss";

const Header = () => {
  const navigate = useNavigate();

  const onClickNavigation = (path) => {
    navigate(path);
  };


  const onClickNotification = () => {
    openRightDrawer({
      title: Strings.notifications,
      children: <NotificationList />
    })
  }
  return (
    <div className="header-container">
      <img
        className="header-logo"
        src={Assets.Images.header_logo}
        alt="header-logo"
        onClick={() => onClickNavigation("/main/dashboard")}
      />
      <div className="header-right-container">
        <img
          className="header-icons"
          src={Assets.Icons.profile}
          alt="profile-icon"
          onClick={() => onClickNavigation("/main/profile")}
        />
        <img
          className="header-icons"
          src={Assets.Icons.notification}
          alt="notification"
          onClick={() => onClickNotification()}
        />
      </div>
    </div>
  );
};

export default Header;
