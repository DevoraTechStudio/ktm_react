import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConstant from './apiConstant';

// Create an instance of axios
// const apiClient = axios.create({
//     baseURL: apiConstant.baseURL,
// });
const apiClient = axios.create({
    baseURL: apiConstant.baseURL,
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    },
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
    proofofdelivery: (requestData) => apiClient.post(apiConstant.proofofdelivery, requestData),
    expense: (requestData) => apiClient.post(apiConstant.expense, requestData),
    deliverydocument: (requestData) => apiClient.post(apiConstant.deliverydocument, requestData),
    deliverydocumentdelet: (requestData) => apiClient.post(apiConstant.deliverydocumentdelet, requestData),
    chat: (requestData) => apiClient.post(apiConstant.chat, requestData),
    leave: (requestData) => apiClient.post(apiConstant.leave, requestData),
    chatlist: (requestData) => apiClient.post(apiConstant.chatlist, requestData),
    financial: (requestData) => apiClient.post(apiConstant.financial, requestData),
    createnewpassword: (requestData) => apiClient.post(apiConstant.createnewpassword, requestData),
    confirmemail: (requestData) => apiClient.post(apiConstant.confirmemail, requestData),
    driverproofupload: (requestData) => apiClient.post(apiConstant.driverproofupload, requestData),
    cancelstop: (requestData) => apiClient.post(apiConstant.cancelstop, requestData),

};

export default api;