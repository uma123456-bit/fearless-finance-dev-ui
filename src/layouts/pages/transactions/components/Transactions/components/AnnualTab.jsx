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
import { useCallback, useContext, useRef, useState } from "react";
import { useTransactionsTable } from "layouts/pages/transactions/components/Transactions/hooks/useTransactionTableData";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the Data Grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the Data Grid
import "ag-grid-community/styles/ag-theme-material.css";
import { useUpdateTransaction } from "authentication/hooks/useUpdateTransaction";
import { useEffect } from "react";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import MDInput from "components/MDInput";
import { useCreateTransaction } from "authentication/hooks/useCreateTransaction";
import { getUserSummaryByDate } from "authentication/hooks/useGetUserSummary";

import * as isLeapYear from "dayjs/plugin/isLeapYear"; // import plugin
import "dayjs/locale/en"; // import locale
import boxShadows from "assets/theme/base/boxShadows";
import { isPinnedRowDataCompleted } from "../hooks/useTransactionTableData";
import { getUserTransactions } from "authentication/hooks/useGetTransactions";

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

function AnnualTab() {
  const gridRef = useRef(null);
  const [transactionsMapped, setTransactionsMapped] = useState({ columns: [], rows: [] });
  const [selectedYear, setSelectedYear] = useState(dayjs().year());

  const [authController, authDispatch] = useAuthenticationProvider();
  const { mutate: updateTransaction, isLoading: isUpdating } = useUpdateTransaction();
  const { mutate: addUserTransaction, isLoading: isAddingTransaction } = useCreateTransaction();

  const handleDateChange = (newDate) => {
    setSelectedYear(newDate.year());
  };

  useEffect(() => {
    const getUserAnnualTransactions = async () => {
      if (authController?.user?.id) {
        const userSummary = await getUserTransactions(authController.user.id, null, selectedYear);

        setTransactionsMapped(
          useTransactionsTable(userSummary?.transactions) ?? { columns: [], rows: [] }
        );
      }
    };

    getUserAnnualTransactions();
  }, [authController.user.id, selectedYear]);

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
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              views={["year"]}
              label="Year"
              slotProps={{
                popper: {
                  sx: {
                    ".MuiPaper-root": {
                      overflow: "hidden",
                      borderRadius: "8px",
                      boxShadow: boxShadows.tabsBoxShadow.indicator,
                    },
                  },
                },
                inputAdornment: {
                  sx: {
                    ".MuiPaper-root": { boxShadow: boxShadows.md },
                  },
                },
              }}
              defaultValue={dayjs()}
              onAccept={handleDateChange}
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
              onRowValueChanged={(params) => {
                if (isPinnedRowDataCompleted(params)) {
                  // save data
                  gridRef.current.api.setGridOption("rowData", [
                    ...transactionsMapped.rows,
                    params.data,
                  ]);
                  //reset pinned row
                  gridRef.current.api.setGridOption("pinnedTopRowData", [{}]);
                }
              }}
              rowData={transactionsMapped.rows}
              columnDefs={transactionsMapped.columns}
              onRowDataUpdated={handleRowEdit}
            />
          )}
        </div>
      </MDBox>
    </Card>
  );
}

export { AnnualTab };
