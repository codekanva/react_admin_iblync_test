import React, { forwardRef, useState } from "react";
import "./styles.scss";

function Toast() {
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState("success");
  const [label, setLabel] = useState("");

  const setToastStatus = (stat = "success", label = "") => {
    setShow(true);
    setStatus(stat);
    setLabel(label);
    setTimeout(() => {
      setShow(false);
      setStatus("");
      setLabel("");
    }, 3000);
  };
  Toast.defaultProps = {
    setToastStatus,
  };

  const baseStyles = {
    success: "success-toast",
    error: "error-toast",
  };

  return (
    <div>
      {show ? (
        <div className={`container-toast ${baseStyles[status]}`}>
          <label>{label}</label>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

const ToastRef = forwardRef(Toast);
export default ToastRef;
