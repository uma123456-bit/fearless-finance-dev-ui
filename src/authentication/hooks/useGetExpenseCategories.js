import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import AuthContext from "authentication/AuthenticationContext";
import { useContext } from "react";
import { getUsers } from "authentication/helpers/users";
import { API_URL } from "authentication/api/axios/constants";

export const getExpenseCategries = async () => {
  const { data } = await axiosClient.get(`/expense_categories`);

  return data;
};

export const useGetExpenseCategories = () => {
  return useQuery({
    queryKey: ["expense_categories"],
    queryFn: () => getExpenseCategries(),
    retry: false,
    onError: (error) => {
      if (error.response.status === 401) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
    },
  });
};
