import { createSlice } from "@reduxjs/toolkit";
import request from "../../services";
import Exported from "../../services/endpoints";
import { showToast } from "../../utils";

export const authSlice = createSlice({
    name: "user",
    initialState: {
        userData: null
    },
    reducers: {
        saveUserData: (state, action) => {
            state.userData = action.payload;
        },
    }
});


export const login = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.LOGIN,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })
}

export const forgotPassword = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.FORGOT_PASSWORD,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })
}

export const verifyOtp = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.VERIFY_OTP,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })
}

export const resetPassword = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.PASSWORD_RESET,
            method: Exported.APIMethods.POST,
            data
        }).then(res => {
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })
}

export const updateNotificationSettings = (status) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.UPDATE_NOTIFICATION + status,
            method: Exported.APIMethods.PUT,
        }).then(res => {
            showToast("Notification preferences updated successfully.")
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })

}

export const viewProfile = () => (dispatch) => {
    request({
        url: Exported.Endpoints.VIEW_PROFILE,
        method: Exported.APIMethods.GET,
    }).then(res => {
        dispatch(saveUserData(res?.data))
    }).catch(err => {
    })
}


export const deleteAccount = () => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.DELETE_ACCOUNT,
            method: Exported.APIMethods.DELETE,
        }).then(res => {
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })

}

export const changePassword = (data) => {
    return new Promise((resolve, reject) => {
        request({
            url: Exported.Endpoints.CHANGE_PASSWORD,
            method: Exported.APIMethods.PUT,
            data
        }).then(res => {
            resolve(res);
        }).catch(err => {
            reject(err);
        })
    })

}

export const { saveUserData } = authSlice.actions;

export default authSlice.reducer;
