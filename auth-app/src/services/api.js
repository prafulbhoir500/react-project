import config from "../config/config";
import axios from "axios";

const api = axios.create({
    baseURL: config.apiBaseURL,
});


export default api;