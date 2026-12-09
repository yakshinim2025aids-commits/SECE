import axios from "axios";

const API = axios.create({
    baseURL:'https://sece-2oaj.onrender.com',
    withCredentials: true,
})
export default API