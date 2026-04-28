import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import commonSlice from "./commonSlice";
import dashboardSlice from "./dashboardSlice";
import dataSourceSlice from "./dataSourceSlice";
import errorReplicationSlice from "./errorReplicationSlice";
import replicationsSlice from "./replicationSlice";
import userSlice from "./userSlice";


const reducers = combineReducers({
    auth: authSlice,
    common: commonSlice,
    user: userSlice,
    datasource: dataSourceSlice,
    replications: replicationsSlice,
    dashboard: dashboardSlice,
    dashboard: dashboardSlice,
    errorReplications: errorReplicationSlice
});

export default reducers;