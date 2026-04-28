import { createSlice } from "@reduxjs/toolkit";
import request from "../../services";
import Exported from "../../services/endpoints";

export const commonSlice = createSlice({
    name: "common",
    initialState: {
        helpAndSupport: []
    },
    reducers: {
        saveHelpAndSupport: (state, action) => {
            state.helpAndSupport = action.payload;
        },
    }
});


export const getAllHelpAndSupportByModule = (module) => async (dispatch) => {
    request({
        url: Exported.Endpoints.HELP_AND_SUPPORT_BY_MODULE + module,
        method: Exported.APIMethods.GET,
    }).then(res => {
        dispatch(saveHelpAndSupport(res?.data))
    }).catch(err => {
    })
}

export const { saveHelpAndSupport } = commonSlice.actions;

export default commonSlice.reducer;
