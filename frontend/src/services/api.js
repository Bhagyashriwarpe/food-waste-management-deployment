import axios from "axios";

const API = axios.create({
    baseURL: process.env.REACT_APP_API_URL || "http://localhost:8080/api"
});

// Automatically add JWT token to every request
API.interceptors.request.use(
    (config) => {

        const user = JSON.parse(
            localStorage.getItem("user")
        );

        if (user?.token) {
            config.headers.Authorization =
                `Bearer ${user.token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

export default API;