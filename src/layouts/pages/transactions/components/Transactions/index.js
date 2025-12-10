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

// @mui material components
import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";
import Icon from "@mui/material/Icon";
import { ToggleButton as MuiToggleButton, TextField, ToggleButtonGroup } from "@mui/material";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDDatePicker from "components/MDDatePicker";

//local
import Transaction from "../Transaction";
import { useCallback, useContext, useRef, useState } from "react";
import DataTable from "examples/Tables/DataTable";
import dataTableData from "layouts/ecommerce/products/product-page/data/dataTableData";
import AuthContext from "authentication/AuthenticationContext";
import { useUser } from "authentication/hooks/useGetUserSummary";
import { useTransactionsTable } from "layouts/pages/transactions/components/Transactions/hooks/useTransactionTableData";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the Data Grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the Data Grid
import "ag-grid-community/styles/ag-theme-material.css";
import "./styles.css";
import { useUpdateTransaction } from "authentication/hooks/useUpdateTransaction";
import { useMemo } from "react";
import { useEffect } from "react";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import MDInput from "components/MDInput";
import { useCreateTransaction } from "authentication/hooks/useCreateTransaction";
import { getUserSummary } from "authentication/api/axios/apis";
import { getUserTransactions } from "authentication/api/axios/apis";
import { getUserSummaryByDate } from "authentication/hooks/useGetUserSummary";
import { setUserSummary } from "authentication/AuthenticationContext";

import * as isLeapYear from "dayjs/plugin/isLeapYear"; // import plugin
import "dayjs/locale/en"; // import locale

dayjs.extend(isLeapYear); // use plugin
dayjs.locale("en"); // use locale

function createNewRowData(transaction) {
  const newData = {
    transaction: transaction.name ?? "test",
    amount: transaction.amount ? `${transaction.amount}` : "500",
    expense_category: transaction.expense_category?.id ?? "N/A",
    transaction_type: transaction.transaction_type ?? "expense", // Adjust this as needed
    transaction_date: transaction.transaction_date ?? dayjs().format("YYYY-MM-DD"),
  };
  return newData;
}

function Transactions(props) {
  const gridRef = useRef(null);
  const [alignment, setAlignment] = useState("Monthly");
  const [transactionsMapped, setTransactionsMapped] = useState({ columns: [], rows: [] });
  const [selectedMonth, setSelectedMonth] = useState(dayjs().month());
  const [selectedYear, setSelectedYear] = useState(dayjs().year());

  const [authController, authDispatch] = useAuthenticationProvider();
  const { mutate: updateTransaction, isLoading: isUpdating } = useUpdateTransaction();
  const { mutate: addUserTransaction, isLoading: isAddingTransaction } = useCreateTransaction();

  const handleDateChange = async (newDate) => {
    const userSummary = await getUserSummaryByDate(
      authController?.user?.id,
      newDate.month(),
      newDate.year()
    );

    setTransactionsMapped(
      useTransactionsTable(userSummary?.transactions) ?? { columns: [], rows: [] }
    );
  };

  useEffect(() => {
    if (authController?.userSummary?.transactions) {
      setTransactionsMapped(
        useTransactionsTable(authController?.userSummary?.transactions) ?? { columns: [], rows: [] }
      );
    }
  }, [authController.user.id]);

  const handleRowEdit = async (updatedTransaction) => {
    try {
      if (updatedTransaction.id) {
        updateTransaction({
          id: updatedTransaction.data.id,
          updateTransaction: updatedTransaction.data,
        });
      } else {
        addUserTransaction({
          newTransaction: updatedTransaction.data,
        });
      }
    } catch (error) {
      console.error("Error updating row", error);
    }
  };

  const getRowData = useCallback(() => {
    const rowData = [];
    gridRef.current.api.forEachNode(function (node) {
      rowData.push(node.data);
    });
    console.log("Row Data:");
    console.table(rowData);
  }, []);

  const clearData = useCallback(() => {
    const rowData = [];
    gridRef.current.api.forEachNode(function (node) {
      rowData.push(node.data);
    });
    const res = gridRef.current.api.applyTransaction({
      remove: rowData,
    });
    printResult(res);
  }, []);

  const addItems = useCallback((addIndex) => {
    const newItems = [createNewRowData(), createNewRowData(), createNewRowData()];
    const res = gridRef.current.api.applyTransaction({
      add: newItems,
      addIndex: addIndex,
    });
    printResult(res);
  }, []);

  const updateItems = useCallback(() => {
    // update the first 2 items
    const itemsToUpdate = [];
    gridRef.current.api.forEachNodeAfterFilterAndSort(function (rowNode, index) {
      // only do first 2
      if (index >= 2) {
        return;
      }
      const data = rowNode.data;
      data.price = Math.floor(Math.random() * 20000 + 20000);
      itemsToUpdate.push(data);
    });
    const res = gridRef.current.api.applyTransaction({
      update: itemsToUpdate,
    });
    printResult(res);
  }, []);

  const onRemoveSelected = useCallback(() => {
    const selectedData = gridRef.current.api.getSelectedRows();
    const res = gridRef.current.api.applyTransaction({
      remove: selectedData,
    });
    printResult(res);
  }, []);

  return (
    <Card>
      <MDBox display="flex" justifyContent="center" alignItems="center" pt={3} px={2}>
        <MDBox display="flex" alignItems="flex-start">
          {/* <MDBox color="text" mr={1} mt={0.3}>
            <Icon color="inherit" fontSize="small">
              date_range
            </Icon>
          </MDBox>
          <MDTypography variant="h4" color="black" fontWeight="light">
            March 2020
          </MDTypography> */}

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              views={["year", "month"]}
              label="Year and Month"
              defaultValue={dayjs()}
              onAccept={handleDateChange}
              // slotProps={{
              //   popper: {
              //     sx: {
              //       ".MuiPaper-root": { border: "1px solid blue", borderRadius: "10px" },
              //     },
              //   },
              // }}
              renderInput={(params) => (
                <MDInput
                  {...params}
                  helperText={null}
                  sx={{
                    ".MuiInputBase-input": { backgroundColor: "blue" },
                  }}
                />
              )}
            />
          </LocalizationProvider>
        </MDBox>
      </MDBox>

      <MDBox mt={2} mb={2}>
        <MDBox mb={1} ml={2}>
          <MDTypography variant="h5" fontWeight="medium" mb={3}>
            Transactions
          </MDTypography>
        </MDBox>
        <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
          {isUpdating ? (
            <div>Updating...</div>
          ) : (
            <AgGridReact
              ref={gridRef}
              {...transactionsMapped.gridOptions}
              rowData={transactionsMapped.rows}
              columnDefs={transactionsMapped.columns}
              // onCellEditingStopped={handleRowEdit}
              // onRowDataUpdated={}
              // onRowEditingStopped={handleRowEdit}
            />
          )}
        </div>
      </MDBox>
    </Card>
  );
}

export default Transactions;
