// src/fetchData.js
import axiosInstance from "./axiosInstance";

const fetchData = async ({ queryKey }) => {
  const [url] = queryKey;
  const response = await axiosInstance.get(url);
  return response.data;
};

export { fetchData };
