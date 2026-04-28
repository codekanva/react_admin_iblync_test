import React, { forwardRef, useState } from "react";
import Assets from "../../assets";
import "./styles.scss";
function RightDrawer() {
  const [data, setData] = useState({});

  const setRightDrawerData = (data) => {
    setData(data);
  };

  const onClickClose = () => {
    setData({});
  };

  RightDrawer.defaultProps = {
    setRightDrawerData,
    setDismissDrawer: onClickClose,
    data,
  };

  if (data && Object.keys(data).length === 0) return null;

  const { title, children } = data;

  return (
    <div>
      <div className="container-drawer" onClick={() => onClickClose()}>
        <div className="right-container" onClick={(e) => e.stopPropagation()}>
          <div className="right-drawer-header-container">
            <label className="right-drawer-title">{title}</label>
            <img
              alt="close"
              src={Assets.Icons.close}
              className="right-drawer-close-icon"
              onClick={() => onClickClose()}
            />
          </div>

          <div className="scrollable-content">{children}</div>
        </div>
      </div>
    </div>
  );
}

const RightDrawerRef = forwardRef(RightDrawer);
export default RightDrawerRef;
