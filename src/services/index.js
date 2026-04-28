import axios from 'axios';
import LoaderRef from "../components/loader";
import { getTokenFromStore, showToast } from '../utils';

const baseURL = `http://${window.location.hostname}:8080/api/v1`;

const axiosInstance = axios.create({
    baseURL,
});

let isRefreshing = false;
let refreshQueue = [];

const processQueue = (error, token = null) => {
    refreshQueue.forEach((promResolve) => {
        if (error) {
            promResolve.reject(error);
        } else {
            promResolve.resolve(token);
        }
    });
    refreshQueue = [];
};

const request = async ({ url, method, data, isLoader = true, headers }) => {
    try {
        const accessToken = getTokenFromStore();
        const config = {
            url: url,
            method,
            data: data ? data : null,
            headers: {
                ...headers,
                Authorization: accessToken ? `${accessToken}` : '',
            },
        };
        if (isLoader) {
            showLoader(isLoader);
        }
        const response = await axiosInstance(config);
        if (isLoader) {
            showLoader(false);
        }
        return response?.data;
    } catch (error) {
        if (isLoader) {
            showLoader(false);
        }

        if (error.response && error.response.status === 401) {
            window.location.href = "/auth/login";
        } else if (error.response && error.response.status === 403) {
            let { data } = error.response;
            let { message } = data;
            showToast(message, "error")
        } else {
            let { data } = error.response;
            let { message } = data;
            showToast(message, "error")
        }

        throw error;
    }
};

const showLoader = (status) => {
    if (LoaderRef && LoaderRef.render && LoaderRef.render.defaultProps) {
        LoaderRef.render.defaultProps.setLoaderStatus(status);
    }
};

export default request;
