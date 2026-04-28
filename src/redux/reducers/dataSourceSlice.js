import { createSlice } from "@reduxjs/toolkit";
import request from "../../services";
import Exported from "../../services/endpoints";
import { showToast } from "../../utils";

export const dataSourceSlice = createSlice({
    name: "datasource",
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


export const getAllDataSourceData = (page = 1, limit = 10, search, filter, isLoader = true) => async (dispatch) => {

    let query = `?page=${page}&limit=${limit}`;

    if (search) {
        query += `&search=${search}`
    }
    if (filter) {
        query += `&filter=${filter}`
    }

    request({
        url: Exported.Endpoints.GET_ALL_DATASOURCE + query,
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


export const updateDataSourceData = (id, data, message) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DATASOURCE + id,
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

export const createDataSourceData = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DATASOURCE + Exported.Endpoints.CREATE,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            showToast("Datasource created successfully.")
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}


export const deleteDataSourceById = (id) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DATASOURCE + id,
            method: Exported.APIMethods.DELETE,
        }).then(res => {
            showToast("Datasource Deleted successfully.")
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const getDataSourceById = (id) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DATASOURCE + id,
            method: Exported.APIMethods.GET,
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const getDataSourceByIdWithSchema = (id) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DATASOURCE_WITH_SCHEMA + id,
            method: Exported.APIMethods.GET,
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const getSchemaFromDetails = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.GET_SCHEME_FROM_DETAILS,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const { saveData, saveCurrentPage, saveTotalItems } = dataSourceSlice.actions;

export default dataSourceSlice.reducer;
