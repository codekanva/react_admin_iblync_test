import { createSlice } from "@reduxjs/toolkit";
import request from "../../services";
import Exported from "../../services/endpoints";
import { showToast } from "../../utils";

export const userSlice = createSlice({
    name: "user",
    initialState: {
        data: [],
        totalItems: 0,
        currentPage: 1
    },
    reducers: {
        saveData: (state, action) => {
            state.data = action.payload;
        },
        saveTotalItems: (state, action) => {
            state.totalItems = action.payload;
        },
        saveCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },
    }
});


export const getAllUserData = (page = 1, limit = 10, search, status, role, isLoader = true) => async (dispatch) => {

    let query = `?page=${page}&limit=${limit}`;

    if (search) {
        query += `&search=${search}`
    }
    if (status) {
        query += `&status=${status}`
    }
    if (role) {
        query += `&role=${role}`
    }
    request({
        url: Exported.Endpoints.GET_ALL_USER + query,
        method: Exported.APIMethods.GET,
        isLoader
    }).then(res => {
        if (res?.data && res?.data?.list) {
            dispatch(saveData(res?.data?.list));
            dispatch(saveCurrentPage(res?.data?.currentPage));
            dispatch(saveTotalItems(res?.data?.totalDocuments));
        }

    }).catch(_err => { })
}


export const updateUserData = (id, data, message) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.USER + id,
            method: Exported.APIMethods.PUT,
            data
        }).then(res => {
            showToast(message)
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const createUserData = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.USER + Exported.Endpoints.CREATE,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            showToast("User created successfully.")
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}


export const deleteUserById = (id) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.USER + id,
            method: Exported.APIMethods.DELETE,
        }).then(res => {
            showToast("User Deleted successfully.")
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const { saveData, saveCurrentPage, saveTotalItems } = userSlice.actions;

export default userSlice.reducer;
