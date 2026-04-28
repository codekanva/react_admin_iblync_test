import React from "react";
import Header from "../components/header";
import SideBar from '../components/sidebar';
import "./layout.scss";

export function MainLayout(props) {
  return (
    <div className="main-layout">
      <Header />

      <div className="main-container">
        <SideBar />

        <main className="main" id="main-layout-container">{props.children}</main>
      </div>
    </div>
  );
}

export default MainLayout;
