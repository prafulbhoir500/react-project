import api from "./api"
import axios from 'axios';

const apiCall = axios.create({
    baseURL: 'https://localhost:44317', // your backend base url
    withCredentials: true,               // important to send cookies
});

export const getAuthStatus = async () => {
    debugger;
    const response = await api.get('/UserInfo.ashx');
    return response.data;
};

// 🔐 Check if user is logged in
export const IsAuthenticated = async () => {
    const res = await api.post("https://localhost:44317/Services/DashboardService.asmx/IsAuthenticated", {});
    return res.data;
};

export const register = async (username, password) => {
    return await api.post("/auth/register", {
        username,
        password,
    });
};

export const loginUser = async (username, password) => {
    return await api.post("/auth/login", {
        username,
        password,
    },
        {
            withCredentials: true,
        }
    );
};


export const authStatus = async () => {
    return await api.post("/auth/status", {
        withCredentials: true,
    });
};


export const logoutUser = async () => {
    return await api.post("/auth/logout",
        {},
        {
            withCredentials: true,
        }
    );
};

export const setup2FA = async () => {
    return await api.post("/auth/2fa/setup",
        {},
        {
            withCredentials: true,
        }
    );
};

export const verify2FA = async (token) => {
    return await api.post("/auth/2fa/verify",
        { token },
        {
            withCredentials: true,
        }
    );
};

export const reset2FA = async () => {
    return await api.post("/auth/2fa/reset",
        {},
        {
            withCredentials: true,
        }
    );
};