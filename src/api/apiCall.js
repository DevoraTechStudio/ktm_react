import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConstant from './apiConstant';

// Create an instance of axios
const apiClient = axios.create({
    baseURL: apiConstant.baseURL,
});

apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// API methods
const api = {
    login: (requestData) => apiClient.post(apiConstant.login, requestData),
    pretrip: (requestData) => apiClient.post(apiConstant.pretrip, requestData),
    drivertrip: (requestData) => apiClient.post(apiConstant.drivertrip, requestData),
    driverlocation: (requestData) => apiClient.post(apiConstant.driverlocation, requestData),
    driverpretrip: (requestData) => apiClient.post(apiConstant.driverpretrip, requestData),

};

export default api;