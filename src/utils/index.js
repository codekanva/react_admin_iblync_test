import LoaderRef from "../components/loader";
import RightDrawerRef from "../components/rightSideDrawer";
import ToastRef from "../components/toast";
import { store } from '../redux/store';

export const toCamelCase = (input) =>
  input
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter, index) =>
      index === 0 ? letter.toLowerCase() : letter.toUpperCase()
    )
    .replace(/\s+/g, "");

export const getComponentFromPath = (key, value, returnKey) => {
  // let routesData = [...routes];

  // for (let i = 0; i < routesData.length; i++) {
  //     const element = routesData[i];
  //     if (element.childrens) {
  //         let checkKeys = key == 'childPath' ? element.path : ''
  //         let data = element.childrens.filter(keys => `${checkKeys}${keys[key]}` == value)[0];
  //         if (data) {
  //             return data
  //         }
  //     }

  // }
  return null;
};

export const getSideBarPermissions = (permissionKey) => {
  // let permissions = getPermissionFromStore();
  // if (permissions) {
  //     return permissions.some(it => it.module == permissionKey && it.isView);
  // }
  // else return false
};

export const openRightDrawer = (data) => {
  if (
    RightDrawerRef &&
    RightDrawerRef.render &&
    RightDrawerRef.render.defaultProps
  ) {
    RightDrawerRef.render.defaultProps.setRightDrawerData(data);
  }
};

export const dismissRightDrawer = () => {
  if (
    RightDrawerRef &&
    RightDrawerRef.render &&
    RightDrawerRef.render.defaultProps
  ) {
    RightDrawerRef.render.defaultProps.setDismissDrawer();
  }
};

export const hexToRgb = (hex, opacity = "") => {
  hex = hex.replace(/^#/, "");

  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return opacity !== undefined
    ? `rgba(${r}, ${g}, ${b}, ${opacity})`
    : `rgb(${r}, ${g}, ${b})`;
};

export const showToast = (label, status = "success") => {
  if (ToastRef && ToastRef.render && ToastRef.render.defaultProps) {
    ToastRef.render.defaultProps.setToastStatus(status, label);
  }
};

export const getTokenFromStore = () => {
  const state = store.getState();
  const token = state.auth?.userData?.token;
  return token;
};

export const getUserId = () => {
  const state = store.getState();
  const id = state.auth?.userData?.id;
  return id;
};

export const showLoader = (status) => {
  if (LoaderRef && LoaderRef.render && LoaderRef.render.defaultProps) {
    LoaderRef.render.defaultProps.setLoaderStatus(status);
  }
};

export const getSqlToSqlData = (key) => {
  const state = store.getState();
  const data = state.replications[key] ?? null;
  return data;
};
