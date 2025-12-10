/**
=========================================================
* Material Dashboard 2 PRO React - v2.2.1
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-pro-react
* Copyright 2024 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

const columns = [
  { headerName: "Transaction", field: "transaction", width: 600 },
  { headerName: "Amount", field: "amount", width: 50 },
  { headerName: "Expense Category", field: "expense_category", width: 100 },
  { headerName: "Transaction Type", field: "transaction_type", width: 100 },
  { headerName: "Transaction Date", field: "transaction_date", width: 100 },
];

const useTransactionsTable = (transactions) => {
  if (transactions) {
    const rows = transactions.map((transaction) => {
      return {
        transaction: transaction.name,
        amount: `$${transaction.amount}`,
        expense_category: transaction.expense_category?.group,
        transaction_type: "Success", // Adjust this as needed
        transaction_date: transaction.transaction_date,
      };
    });
    return { columns, rows };
  }
};

export default useTransactionsTable;
