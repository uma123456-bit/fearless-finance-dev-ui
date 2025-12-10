import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axios/client";
import { API_URL } from "context/Authentication/constants";
import dayjs from "dayjs";

const addUserTransaction = async (id, newTransactionData) => {
  if (newTransactionData) {
    const { data: newlyAddedTransaction } = await axiosClient.post(`${API_URL}/transactions`, {
      transaction: {
        amount: newTransactionData.amount,
        name: newTransactionData.transaction,
        transaction_date: newTransactionData.transaction_date ?? dayjs().format("YYYY-MM-DD"),
        transaction_type: newTransactionData.transaction_type ?? "expense",
      },
    });
    return newlyAddedTransaction;
  }
};

export const useCreateTransaction = () => {
  return useMutation({
    queryKey: ["createTransaction"],
    mutationFn: (res) => addUserTransaction(res.id, res.newTransaction),
    onError: (error) => {
      console.log("error", error);
    },
  });
};
