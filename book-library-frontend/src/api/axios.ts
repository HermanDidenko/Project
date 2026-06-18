import axios from "axios";

// eslint-disable-next-line no-undef
declare const process: { env: { REACT_APP_API_BASE_URL?: string } };
const baseURL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5049/api";

const axiosInstance = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

/* ================= REQUEST ================= */

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("jwt");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

/* ================= RESPONSE ================= */

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;

        if (status === 401) {
            localStorage.removeItem("jwt");
            localStorage.removeItem("username");

            if (window.location.pathname !== "/") {
                window.location.href = "/";
            }
        }

        if (status === 403) {
            alert("You do not have permission to perform this action.");
        }

        if (status >= 500) {
            alert("Server error. Please try again later.");
        }

        return Promise.reject(error);
    }
);

export const setAuthToken = (token: string | null) => {
    if (token) {
        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
        delete axiosInstance.defaults.headers.common["Authorization"];
    }
};

export default axiosInstance;
