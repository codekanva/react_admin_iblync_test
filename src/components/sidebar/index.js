import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Assets from "../../assets";
import Strings from "../../utils/strings";
import ModalComponent from "../modal";
import "./styles.scss";

const Sidebar = () => {
  const [navLink] = useState([
    {
      to: "/main/dashboard",
      label: "Dashboard",
      Icon: Assets.Icons.dashboard,
      ActiveIcon: Assets.Icons.active_dashboard,
      id: "1",
      permissionKey: "Dashboard"
    },
    {
      to: "/main/user-management",
      label: "User Management",
      Icon: Assets.Icons.user,
      ActiveIcon: Assets.Icons.active_user,
      id: "2",
      permissionKey: "Users"
    },
    {
      to: "/main/data-source",
      label: "Data Source",
      Icon: Assets.Icons.data_source,
      ActiveIcon: Assets.Icons.active_datasource,
      id: "4",
      permissionKey: "DataSource"
    },
    {
      to: "/main/replication",
      label: "Replication",
      Icon: Assets.Icons.replication,
      ActiveIcon: Assets.Icons.active_replications,
      id: "5",
      permissionKey: "Replication"
    },
    {
      to: "/main/reports",
      label: "Reports",
      Icon: Assets.Icons.report,
      ActiveIcon: Assets.Icons.active_reports,
      id: "6",
      permissionKey: "Reports"
    },
    {
      to: "/main/settings",
      label: "Settings",
      Icon: Assets.Icons.setting,
      ActiveIcon: Assets.Icons.active_settings,
      id: "7",
      permissionKey: "Settings"
    },
    {
      to: "/main/help-support",
      label: "Help and Support",
      Icon: Assets.Icons.help_and_support,
      ActiveIcon: Assets.Icons.active_help_and_support,
      id: "8",
      permissionKey: "HelpAndSupport"
    }
  ]);

  let navigate = useNavigate();


  const [showLogout, setShowLogout] = useState(false)


  const onClickNav = async (label) => {
    if (label === "Log out") {
      setShowLogout(true)
    }
  };


  const onClickYes = () => {
    setShowLogout(false)
    navigate('/auth/login')
  }

  const location = useLocation();

  return (
    <div id="sideBar" className="side-bar-container">

      {navLink.map(({ to, label, Icon, ActiveIcon }, index) => {
        return (
          <NavLink
            to={to}
            onClick={() => onClickNav(label)}
            style={{ textDecoration: "none" }}
            key={`${index}`}
          >
            <div
              className={`
                ${location.pathname === to
                  ? "side-bar-active"
                  : "in-active-side-bar"
                }
                `}
            >
              <div className="side-bar-list">
                <span>
                  <img
                    alt={location.pathname}
                    src={location.pathname === to ? ActiveIcon : Icon}
                    className={`sidebar-icon`}
                  />
                </span>
                {
                  <span
                    className={`${location.pathname === to
                      ? "active-label"
                      : "in-active-label"
                      } 
                      `}
                  >
                    {label}
                  </span>
                }
              </div>
            </div>
          </NavLink>
        );
      })}


      <div
        onClick={() => onClickNav("Log out")}
        style={{ textDecoration: "none", cursor: 'pointer' }}
      >
        <div className="logout-side-bar-list">
          <img
            alt="Log Out"
            src={Assets.Icons.logout}
            className="sidebar-icon"
          />
          <span className="in-active-label">Logout</span>
        </div>
      </div>

      <ModalComponent
        show={showLogout}
        label={Strings.logout_question_mark}
        onClickPrimary={() => onClickYes()}
        onClickSecondary={() => setShowLogout(!showLogout)}
      >
        {Strings.confirmLogoutMessage}
      </ModalComponent>
    </div>
  );
};

export default Sidebar;
