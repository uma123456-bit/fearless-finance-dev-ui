import { useQuery } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";

export const getUsers = async () => {
  try {
    const response = await axiosClient.get("/aide/users");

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

export const useGetUsers = (userId, month, year) => {
  return useQuery({
    queryKey: ["getUsers"],
    queryFn: () => getUsers(),
    retry: false,
    onError: (error) => {
      if (error.response.status === 401) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
    },
  });
};
