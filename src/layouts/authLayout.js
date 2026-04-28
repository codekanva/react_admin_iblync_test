import React from "react";
import "./layout.scss";
import Assets from "../assets";

export function AuthLayout(props) {
  const {
    children,
    title,
    description
  } = props;

  return (
    <div className="login-main-container">
      <div className='auth-background-container'>
        <img src={Assets.Images.logo} alt="logo" className="logo" />
        <label className="auth-title">{title}</label>
        {description && <label className="auth-description">{description}</label>}
        <div className="auth-children">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
