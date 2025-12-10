import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";

/**
 * Function to update user annual expense target
 * @param {string} id - The ID of the annual expense to update
 * @param {Object} updatedAnnualExpense - The new data for the annual expense
 * @param {string} userId - The ID of the user
 * @param {string} userScenarioId - The ID of the user's scenario
 * @returns {Promise<Object>} - The updated annual expense data
 */

export const updateAnnualExpense = async (id, updatedAnnualExpense, userId, userScenarioId) => {
  const { data } = await axiosClient.patch(
    `/aide/users/${userId}/user_scenarios/${userScenarioId}/annual_need_targets/${id}`,
    {
      annual_need_target: {
        amount: updatedAnnualExpense.updatedValue,
      },
    }
  );
  return data;
};

export const useUpdateAnnualExpense = () => {
  return useMutation({
    queryKey: ["annual_need_targets"],
    mutationFn: (res) =>
      updateAnnualExpense(res.id, res.updatedAnnualExpense, res.userId, res.scenarioId),
    onError: (error) => {
      console.log("error", error);
    },
  });
};
