import axios from "axios";

const API = axios.create({
    baseURL: `${window.location.protocol}//${window.location.hostname}:3000`,
    withCredentials: true,
})
export default API