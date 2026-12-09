import { io } from "socket.io-client";
import API from "./services/api";

const socket = io(API.defaults.baseURL, {
    autoConnect: false,
    withCredentials: true,

})

export default socket;