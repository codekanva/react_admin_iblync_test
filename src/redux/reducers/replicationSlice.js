import { createSlice } from "@reduxjs/toolkit";
import request from "../../services";
import Exported from "../../services/endpoints";
import { showToast } from "../../utils";

export const replicationsSlice = createSlice({
    name: "replications",
    initialState: {
        droppedTable: [],
        droppedJson: {},
        actualJson: {},
        data: [],
        totalItems: 0,
        currentPage: 1,
        uncheckedKeys: [],
        tabs: [
            {
                title: "New Tab",
                destinationTable: null,
                droppedTable: [],
                actualJson: {},
                droppedJson: {},
                status: ''
            }
        ],
        activeTab: 0,
        destinationSqlToSqlTables: [],
        sourceSqlToSqlTables: [],
        droppedSqlToSqlTables: []
    },
    reducers: {
        saveDroppedTable: (state, action) => {
            let item = [...state.droppedTable]
            item.push(action.payload);
            state.droppedTable = [...item]
        },
        removeDroppedTable: (state, action) => {
            let item = [...state.droppedTable];
            const index = item.indexOf(action.payload);
            if (index !== -1) {
                item.splice(index, 1);
            }
            state.droppedTable = [...item];
        },
        removeAllDroppedTable: (state, action) => {
            state.droppedTable = [];
        },
        saveMultipleDroppedTable: (state, action) => {
            state.droppedTable = [...action.payload]
        },
        saveDroppedJson: (state, action) => {
            let item = {
                ...state.droppedJson
            }
            item = {
                ...item,
                ...action.payload
            }
            state.droppedJson = { ...item }
        },
        replaceDroppedJson: (state, action) => {
            let item = {
                ...action.payload
            }
            state.droppedJson = { ...item }
        },
        saveActualJson: (state, action) => {
            let item = {
                ...action.payload
            }
            state.actualJson = { ...item }
        },
        saveData: (state, action) => {
            state.data = action.payload;
        },
        saveTotalItems: (state, action) => {
            state.totalItems = action.payload;
        },
        saveCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },
        clearMappedData: (state, action) => {
            state.droppedTable = [];
            state.droppedSqlToSqlTables = [];
            state.droppedJson = {};
            state.actualJson = {};
        },
        saveUncheckedKeys: (state, action) => {
            let item = [...state.uncheckedKeys];
            item.push(action.payload);
            state.uncheckedKeys = [...item]
        },
        removeUncheckedKeys: (state, action) => {
            let item = [...state.uncheckedKeys];
            const index = item.findIndex(it => it === action.payload);
            if (index >= 0) {
                item.splice(index, 1)
            }
            state.uncheckedKeys = [...item]
        },
        saveTabs: (state, action) => {
            state.tabs = [...action.payload]
        },
        saveActiveTab: (state, action) => {
            state.activeTab = action.payload
        },
        saveDestinationSqlToSqlTables: (state, action) => {
            state.destinationSqlToSqlTables = action.payload
        },
        saveSourceSqlToSqlTables: (state, action) => {
            state.sourceSqlToSqlTables = action.payload
        },
        saveDroppedSqlToSqlTables: (state, action) => {
            state.droppedSqlToSqlTables = action.payload
        },
    }
});

export const getAllDataSourceDropDown = () => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DATASOURCE + Exported.Endpoints.GET_DATASOURCE_REPLICATION,
            method: Exported.APIMethods.GET,
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const fetchMappingTables = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.REPLICATION + Exported.Endpoints.MAPPING_TABLE,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const getAllReplications = (page = 1, limit = 10, search, filter, isLoader = true) => async (dispatch) => {

    let query = `?page=${page}&limit=${limit}`;

    if (search) {
        query += `&search=${search}`
    }
    if (filter) {
        query += `&filter=${filter}`
    }

    request({
        url: Exported.Endpoints.REPLICATION + Exported.Endpoints.GET_ALL + query,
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

export const updateReplicationData = (id, data, message) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.REPLICATION + id,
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

export const deleteReplicationById = (id) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.REPLICATION + id,
            method: Exported.APIMethods.DELETE,
        }).then(res => {
            showToast("Replication Deleted successfully.")
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}


export const createReplication = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.REPLICATION + Exported.Endpoints.CREATE,
            method: Exported.APIMethods.POST,
            data,
            isLoader: false
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })
}

export const sourceAPI = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.SOURCE_DATA,
            method: Exported.APIMethods.POST,
            data,
            isLoader: false
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })

}

export const destinationAPI = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DESTINATION_DATA,
            method: Exported.APIMethods.POST,
            data,
            isLoader: false
        }).then(res => {
            resolve(res?.data)
        }).catch(_err => {
            reject(_err)
        })
    })

}

export const {
    saveDroppedTable,
    removeDroppedTable,
    removeAllDroppedTable,
    saveMultipleDroppedTable,
    saveDroppedJson,
    clearMappedData,
    replaceDroppedJson,
    saveActualJson,
    saveCurrentPage,
    saveData,
    saveTotalItems,
    saveUncheckedKeys,
    removeUncheckedKeys,
    saveTabs,
    saveActiveTab,
    saveDestinationSqlToSqlTables,
    saveDroppedSqlToSqlTables,
    saveSourceSqlToSqlTables
} = replicationsSlice.actions;

export default replicationsSlice.reducer;
