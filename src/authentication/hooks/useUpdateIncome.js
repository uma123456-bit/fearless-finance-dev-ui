import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import { API_URL } from "context/Authentication/constants";
/**
 * Function to update user income transaction
 * @param {string} id - The ID of the transaction to update
 * @param {Object} newTransactionData - The new data for the transaction
 * @returns {Promise<Object>} - The updated transaction data
 */
export const updateUserIncome = async (id, newIncome, userId, userScenarioId, isAnnual) => {
  const payload = {};

  if (isAnnual) {
    payload.annual_after_tax_income = { amount_cents: newIncome.updatedValue }; // Convert to cents
    const { data } = await axiosClient.patch(
      `/aide/users/${userId}/user_scenarios/${userScenarioId}/annual_after_tax_incomes/${id}`,
      payload
    );
    return data;
  } else {
    payload.income = { [newIncome.originalKey]: newIncome.updatedValue }; // Convert to cents
    const { data } = await axiosClient.patch(
      `/aide/users/${userId}/user_scenarios/${userScenarioId}/incomes/${id}`,
      payload
    );
    return data;
  }
};

export const useUpdateUserIncome = () => {
  return useMutation({
    queryKey: ["updateIncome"],
    mutationFn: (res) =>
      updateUserIncome(res.id, res.newIncome, res.userId, res.scenarioId, res.isAnnual),
    onError: (error) => {
      console.log("error", error);
    },
  });
};
