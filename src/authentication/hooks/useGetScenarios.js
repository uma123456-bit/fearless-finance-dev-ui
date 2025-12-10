import { useContext } from "react";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import AuthContext from "authentication/AuthenticationContext";

import { getUsers } from "authentication/helpers/users";
import { API_URL } from "authentication/api/axios/constants";

export const getScenarios = async (userId) => {
  // const { data } = await axiosClient.get(`${API_URL}/user_scenarios`);
  const { data: scenarioData } = await axiosClient.get(
    `${API_URL}/aide/users/${userId}/user_scenarios/`
  );

  console.log("scenarioData", scenarioData);
  return scenarioData?.user_scenarios;
};

export const useGetScenarios = (userId) => {
  return useQuery({
    queryKey: ["scenarios"],
    queryFn: () => getScenarios(userId),
    retry: false,
    onError: (error) => {
      console.warn("error grabbing scenarious");
    },
  });
};
