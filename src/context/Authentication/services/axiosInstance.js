// src/axiosInstance.js
import axios from "axios";

const API_URL = "https://www.fearlessfinance.com/api/v1";

const axiosInstance = axios.create({
  baseURL: "https://www.fearlessfinance.com/api/v1", // Replace with your API base URL
  headers: {
    common: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      Pragma: "no-cache",
    },
  },
});

export default axiosInstance;
