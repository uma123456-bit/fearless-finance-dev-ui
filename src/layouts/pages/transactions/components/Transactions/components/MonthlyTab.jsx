import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import { useEffect, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { useUpdateTransaction } from "authentication/hooks/useUpdateTransaction";
import { useCreateTransaction } from "authentication/hooks/useCreateTransaction";
import { getUserTransactions } from "authentication/hooks/useGetTransactions";
import { useTransactionsTable } from "layouts/pages/transactions/components/Transactions/hooks/useTransactionTableData";
import { isPinnedRowDataCompleted } from "../hooks/useTransactionTableData";

function MonthlyTab() {
  const gridRef = useRef(null);
  const [transactionsMapped, setTransactionsMapped] = useState({ columns: [], rows: [], gridOptions: {} });
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const [authController] = useAuthenticationProvider();
  const { mutate: updateTransaction, isLoading: isUpdating } = useUpdateTransaction();
  const { mutate: addUserTransaction } = useCreateTransaction();

  // Handle date change
  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
  };

  // Fetch all transactions for the month, then filter by exact date
  useEffect(() => {
    async function fetchData() {
      if (!authController?.user?.id) return;

      // Get all transactions for the month
      const allTransactions = await getUserTransactions(
        authController.user.id,
        selectedDate.month(),
        selectedDate.year()
      );

      // Filter by exact day
      const filteredTransactions = allTransactions?.transactions?.filter((t) => {
        const txDate = dayjs(t.transaction_date);
        return txDate.month() === selectedDate.month() && txDate.year() === selectedDate.year();
      });


      setTransactionsMapped(
        useTransactionsTable(filteredTransactions) ?? { columns: [], rows: [], gridOptions: {} }
      );
    }

    fetchData();
  }, [authController?.user?.id, selectedDate]);

  // Save row edits
  const handleRowEdit = async (params) => {
    if (params?.data?.id) {
      updateTransaction({ id: params.data.id, updateTransaction: params.data });
    } else {
      addUserTransaction({ newTransaction: params.data });
    }
  };

  useEffect(() => {
    async function fetchData() {
      if (!authController?.user?.id) return;

      const allTransactions = await getUserTransactions(
        authController.user.id,
        selectedDate.month(),
        selectedDate.year()
      );

      const filteredTransactions = allTransactions?.transactions?.filter((t) => {
        const txDate = dayjs(t.transaction_date);
        return txDate.month() === selectedDate.month() && txDate.year() === selectedDate.year();
      });

      setTransactionsMapped(
        useTransactionsTable(filteredTransactions) ?? { columns: [], rows: [], gridOptions: {} }
      );
    }

    fetchData();
  }, [authController?.user?.id, selectedDate]);

  return (
    <Card>
      {/* Date Picker */}
      <MDBox display="flex" justifyContent="center" pt={3}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            views={["year", "month"]}
            label="Select Month and Year"
            value={selectedDate}
            onChange={handleDateChange}
            renderInput={(params) => <MDInput {...params} />}
          />

        </LocalizationProvider>
      </MDBox>

      {/* Title */}
      <MDBox mt={3} ml={2}>
        <MDTypography variant="h5" fontWeight="medium">
          Transactions
        </MDTypography>
      </MDBox>

      {/* Grid */}
      <MDBox mt={2} px={2}>
        <div className="ag-theme-material" style={{ width: "100%", height: 800 }}>
          <AgGridReact
            ref={gridRef}
            rowData={transactionsMapped.rows}
            columnDefs={[
              ...transactionsMapped.columns,
              {
                field: "amount",
                headerName: "Amount",
                editable: true,
                valueFormatter: (params) =>
                  params.value ? `$${Number(params.value).toLocaleString()}` : "$0",
                cellStyle: { textAlign: "right" },
              },

            ]}
            defaultColDef={{
              flex: 1,
              editable: true,
              sortable: true,
              filter: true,
              resizable: true,
            }}
            editType="fullRow"
            pinnedTopRowData={[{}]}
            onRowValueChanged={(params) => {
              if (isPinnedRowDataCompleted(params)) {
                handleRowEdit(params);
                gridRef.current.api.setGridOption("rowData", [
                  ...transactionsMapped.rows,
                  params.data,
                ]);
                gridRef.current.api.setGridOption("pinnedTopRowData", [{}]);
              } else {
                handleRowEdit(params);
              }
            }}
          />
        </div>
      </MDBox>
    </Card>
  );
}

export { MonthlyTab };
