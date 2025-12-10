import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import AuthContext from "authentication/AuthenticationContext";
import { useContext } from "react";
import { getUsers } from "authentication/helpers/users";
import { API_URL } from "authentication/api/axios/constants";

export const getUserTransactions = async (userId, month, year) => {
  if (month && year) {
    const { data } = await axiosClient.get(
      `/aide/users/${userId}/transactions??date[month]=${month + 1}&date[year]=${year}`
    );

    return data;
  } else {
    const { data } = await axiosClient.get(
      `/aide/users/${userId}/transactions??date[month]=${month + 1}&date[year]=${year}`
    );

    return data;
  }
};

export const useGetUserTransactions = (userId, month, year) => {
  return useQuery({
    queryKey: ["userTransactions", { userId, month, year }],
    queryFn: () => getUserTransactions(userId, month, year),
    retry: false,
    onError: (error) => {
      if (error.response.status === 401) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
    },
  });
};

// export const useLazyUser = (userId, month, year) => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (userId, month, year) => {
//       getUserSummaryByDate(userId, month, year);
//       queryClient.getQueryData(["validation", { userId, month, year }]);
//     },
//     onSuccess: (data) => {
//       queryClient.setQueryData(
//         ["user", { userId: data.userId, month: data.month, year: data.year }],
//         data
//       );
//     },
//   });
// };
