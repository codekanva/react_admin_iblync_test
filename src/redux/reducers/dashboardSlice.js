import { createSlice } from "@reduxjs/toolkit";
import moment from "moment/moment";
import request from "../../services";
import Exported from "../../services/endpoints";

export const dashboardSlice = createSlice({
    name: "dashboard",
    initialState: {
        replications: [],
        incomingMutation: [],
        incomingTopics: [],
        outgoingTopics: [],
        outgoingMutation: [],
        currentReplication: '',
        currentDuration: -1,
        cpuMetrics: [],
        memoryMetrics: []
    },
    reducers: {
        saveReplications: (state, action) => {
            state.replications = action.payload;
        },
        saveIncomingMutation: (state, action) => {
            state.incomingMutation = action.payload;
        },
        saveIncomingTopics: (state, action) => {
            state.incomingTopics = action.payload;
        },
        saveOutgoingMutation: (state, action) => {
            state.outgoingMutation = action.payload;
        },
        saveOutgoingTopics: (state, action) => {
            state.outgoingTopics = action.payload;
        },
        saveCurrentReplication: (state, action) => {
            state.currentReplication = action.payload;
        },
        saveCurrentDuration: (state, action) => {
            state.currentDuration = action.payload;
        },
        saveCPUMetrics: (state, action) => {
            state.cpuMetrics = action.payload;
        },
        saveMemoryMetrics: (state, action) => {
            state.memoryMetrics = action.payload;
        },
    }
});


export const getAllReplication = () => async (dispatch) => {
    request({
        url: Exported.Endpoints.DASHBOARD_REPLICATION,
        method: Exported.APIMethods.GET,
    }).then(res => {
        let item = res?.data && Array.isArray(res?.data) && res?.data?.length > 0 ? res?.data[0].value : null;

        if (item) {
            dispatch(saveCurrentReplication(item));
            dispatch(saveCurrentDuration(30))
        }
        dispatch(saveReplications(res?.data))
    }).catch(err => {
    })
}

export const getIncomingOutgoingMutations = (replicationName, duration, showLoader) => async (dispatch) => {
    request({
        url: Exported.Endpoints.DASHBOARD_INCOMING_OUTGOING + `?replicationName=${replicationName}&duration=${duration}`,
        method: Exported.APIMethods.GET,
        isLoader: showLoader
    }).then(res => {
        let data = res?.data;

        let incomingTopics = [];

        let outgointTopics = [];

        let incoming = Object.entries(data).map(([key, records]) => {
            let result = {
                name: moment(records[0].date).format("hh:mm a"),
                toolTipData: moment(records[0].date).format("DD MMM YYYY, hh:mm a"),
            };
            records.forEach(record => {
                result[record.topic] = record.incomingDelta;
                if (!incomingTopics.includes(record.topic)) {
                    incomingTopics.push(record.topic);
                }
            });

            return result;
        });

        let outgoing = Object.entries(data).map(([key, records]) => {
            let result = {
                name: moment(records[0].date).format("hh:mm a"),
                toolTipData: moment(records[0].date).format("DD MMM YYYY, hh:mm a"),
            };
            records.forEach(record => {
                result[record.topic] = record.outgoingDelta;
                if (!outgointTopics.includes(record.topic)) {
                    outgointTopics.push(record.topic);
                }
            });
            return result;
        });

        dispatch(saveIncomingMutation(incoming));
        dispatch(saveOutgoingMutation(outgoing));
        dispatch(saveIncomingTopics(incomingTopics))
        dispatch(saveOutgoingTopics(outgointTopics))

    }).catch(err => {
    })
}

export const getOSMetrics = (duration, showLoader) => async (dispatch) => {
    request({
        url: Exported.Endpoints.DASHBOARD_OS_METRICS + `?duration=${duration}`,
        method: Exported.APIMethods.GET,
        isLoader: showLoader
    }).then(res => {
        let data = res?.data ?? [];
        let cpuMetrics = [];
        let memoryMetrics = [];
        data?.map(it => {
            let cpu = {
                name: moment(it?.createdAt).format("hh:mm a"),
                toolTipData: moment(it?.createdAt).format("DD MMM YYYY, hh:mm a"),
                cpu: parseFloat(`${it?.systemCPUPercent}`).toFixed(2)
            }
            let memory = {
                name: moment(it?.createdAt).format("hh:mm a"),
                toolTipData: moment(it?.createdAt).format("DD MMM YYYY, hh:mm a"),
                memory: parseFloat(`${it?.memoryUsagePercent}`).toFixed(2)
            }
            cpuMetrics.push(cpu);
            memoryMetrics.push(memory);
        });

        dispatch(saveCPUMetrics(cpuMetrics));
        dispatch(saveMemoryMetrics(memoryMetrics));
    }).catch(err => {
    })
}

export const {
    saveReplications,
    saveIncomingMutation,
    saveOutgoingMutation,
    saveCurrentDuration,
    saveCurrentReplication,
    saveIncomingTopics,
    saveOutgoingTopics,
    saveCPUMetrics,
    saveMemoryMetrics
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
