import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";

/**
 * Function to update user income transaction
 * @param {string} id - The ID of the transaction to update
 * @param {Object} newTransactionData - The new data for the transaction
 * @returns {Promise<Object>} - The updated transaction data
 */
export const updateMonthlyExpense = async (id, updatedMonthlyExpense, userId, userScenarioId) => {
  const { data } = await axiosClient.patch(
    `/aide/users/${userId}/user_scenarios/${userScenarioId}/expense_targets/${id}`,
    {
      expense_target: {
        amount: updatedMonthlyExpense.updatedValue,
      },
    }
  );
  return data;
};

export const useUpdateMonthlyExpense = () => {
  return useMutation({
    queryKey: ["expense_targets"],
    mutationFn: (res) =>
      updateMonthlyExpense(res.id, res.updatedMonthlyExpense, res.userId, res.scenarioId),
    onError: (error) => {
      console.log("error", error);
    },
  });
};
