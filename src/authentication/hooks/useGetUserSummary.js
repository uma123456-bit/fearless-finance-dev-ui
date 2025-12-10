import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import AuthContext from "authentication/AuthenticationContext";
import { useContext } from "react";
import { getUsers } from "authentication/helpers/users";
import { API_URL } from "authentication/api/axios/constants";

export const getUserSummaryByDate = async (userId, month, year) => {
  if (month && year) {
    const { data } = await axiosClient.get(
      `/aide/users/${userId}/summary??date[month]=${month + 1}&date[year]=${year}`
    );
    return data;
  } else {
    const { data } = await axiosClient.get(
      `/aide/users/${userId}/summary??date[month]=${month + 1}&date[year]=${year}`
    );

    return data;
  }
};

export const useGetUserSummary = (userId, month, year) => {
  return useQuery({
    queryKey: ["userSummary", { userId, month, year }],
    queryFn: () => getUserSummaryByDate(userId, month, year),
    retry: false,
    onError: (error) => {
      console.warn("error getting user Summary");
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
