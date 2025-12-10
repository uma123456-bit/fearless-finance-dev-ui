import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import { API_URL } from "context/Authentication/constants";

const updateUserTransaction = async (id, newTransactionData) => {
  const { data: updatedTransacton } = await axiosClient.patch(`${API_URL}/transactions/${id}`, {
    transaction: {
      amount: newTransactionData.amount,
      name: newTransactionData.transaction,
      transaction_date: newTransactionData.transaction_date,
      transaction_type: newTransactionData.transaction_type,
    },
  });
  return updatedTransacton;
};

export const useUpdateTransaction = () => {
  return useMutation({
    queryKey: ["updateTransaction"],
    mutationFn: (res) => updateUserTransaction(res.id, res.updateTransaction),
    onError: (error) => {
      console.log("error", error);
    },
  });
};
