import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
  withCredentials: true,                // send/receive cookies
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
