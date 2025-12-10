import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import { API_URL } from "context/Authentication/constants";
import dayjs from "dayjs";

export const addScenario = async (userId) => {
  if (userId) {
    const { data: newScenario } = await axiosClient.post(
      `${API_URL}/aide/users/${userId}/user_scenarios`
    );
    return newScenario;
  }
};

export const useAddScenario = (userId) => {
  return useMutation({
    queryKey: ["addScenario", userId],
    mutationFn: (res) => addScenario(userId),
    onError: (error) => {
      console.log("error", error);
    },
  });
};
