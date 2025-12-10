import axios from "axios";
import { API_URL } from "./constants";

const axiosClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    // first grab token if it exists
    const token = localStorage.getItem("accessToken");

    //now add the token to all reaquest headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  async (response) => {
    if (response.status && response.config.url === "/auth/sign_in") {
      axiosClient.defaults.headers.common["access-token"] = response.headers["access-token"];
      axiosClient.defaults.headers.common["client"] = response.headers["client"];
      axiosClient.defaults.headers.common["uid"] = response.headers["uid"];
      axiosClient.defaults.headers.common["token-type"] = response.headers["token-type"];
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error?.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // const refreshToken = localStorage.getItem("refreshToken");
      // // const response = await axios.post(`${API_URL}/refresh-token`, {
      // //   token: refreshToken,
      // // });
      // if (response?.status === 200) {
      //   localStorage.setItem("accessToken", response.headers["access-token"]);
      //   axiosClient.defaults.headers.Authorization = `Bearer ${response.headers["access-token"]}`;
      //   return axiosClient(originalRequest);
      // }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
