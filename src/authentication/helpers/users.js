import axiosClient from "../api/axios/client";

export const getUsers = async () => {
  try {
    const response = await axiosClient.post("/aide/users");

    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Login failed", error);
    throw error;
  }
};
