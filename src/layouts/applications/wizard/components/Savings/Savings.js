/**
=========================================================
* Material Dashboard 2 PRO React - v2.2.1
=========================================================
*/

import { useCallback, useMemo, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { AppBar, Divider, Grid, Icon, Tab, Tabs } from "@mui/material";
import { AgGridReact } from "ag-grid-react";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import MDEditor from "components/MDEditor";

import { currencyFormatter } from "helpers/currencyFormatter";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import { transformAccountsData } from "./helpers/transformAccountsData";
import { transFormSavingsData } from "./helpers/transformSavingsData";
import { transformDebtData } from "./helpers/transformDebtData";

/* -----------------------------------------------------
   CONSTANTS
----------------------------------------------------- */
const ACCOUNT_TYPES = ["Asset", "Debt"];

const ASSET_TYPES = [
  "Cash Savings Account",
  "Brokerage Account",
  "Illiquid Investment",
  "Main Residence Value",
  "Collections",
  "Qualified Retirement",
  "Qualified College",
  "Additional Properties",
  "Annuities",
  "Funds owed to you",
  "Other Asset",
];

const DEBT_TYPES = [
  "Student loans",
  "Main Residence Mortgage",
  "HELOC or Home Equity Loan",
  "Car/Boat/RV loan",
  "Credit Card REVOLVING balance",
  "Additional Property Mortgage",
  "Consumer Loan",
  "Product Loan",
  "Funds owed to a family member/friend",
  "Other Debt",
];


/* -----------------------------------------------------
   HELPERS
----------------------------------------------------- */
const parseAmount = (value) => {
  const num = parseFloat(String(value ?? "").replace(/[^0-9.-]/g, ""));
  return isNaN(num) ? 0 : num;
};

/* -----------------------------------------------------
   MAIN COMPONENT
----------------------------------------------------- */
function DebtTable({ data }) {
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  const [tabValue, setTabValue] = useState(0);

  /* =====================================================
     ACCOUNTS (EDITABLE)
  ===================================================== */

  const [accountsRowData, setAccountsRowData] = useState([]);

  /* ===================== COLUMN DEFINITIONS ===================== */
  const accountsColDefs = useMemo(
    () => [
      {
        field: "name",
        headerName: "Name",
        editable: true,
      },
      {
        field: "type",
        headerName: "Type",
        editable: false,
        hide: true, //  hidden but still exists in row data
      },
      {
        field: "category",
        headerName: "Type",
        editable: true,
        cellEditor: "agSelectCellEditor",
        cellEditorParams: {
          values: [...ASSET_TYPES, ...DEBT_TYPES],
        },

      },

      {
        field: "balance",
        headerName: "Balance",
        editable: true,
        valueFormatter: (params) =>
          currencyFormatter(parseAmount(params.value), "$"),
        cellStyle: { textAlign: "right" },
      },
    ],
    []
  );

  /* ===================== INITIALIZE DATA ===================== */
  useEffect(() => {
    if (sharedData?.accountsTable?.rowData?.length) {
      setAccountsRowData(sharedData.accountsTable.rowData);
      return;
    }

    if (data?.data?.length) {
      const transformed = transformAccountsData(data.data);

      setAccountsRowData(transformed);

      setSharedData((s) => ({
        ...s,
        accountsTable: {
          rowData: transformed,
          colDefs: accountsColDefs,
        },
      }));
    }
  }, [data, accountsColDefs, setSharedData, sharedData]);



  const handleAddAccount = () => {
    const newRow = {
      name: "",
      type: "Asset", //  default
      category: "",
      balance: "",
    };

    setAccountsRowData((prev) => {
      const updated = [...prev, newRow];

      setSharedData((s) => ({
        ...s,
        accountsTable: {
          rowData: updated,
          colDefs: accountsColDefs,
        },
      }));

      return updated;
    });
  };


  const handleAccountsChange = useCallback((params) => {
    const { colDef, data } = params;

    if (colDef.field === "category") {
      if (DEBT_TYPES.includes(data.category)) {
        data.type = "Debt";
      } else if (ASSET_TYPES.includes(data.category)) {
        data.type = "Asset";
      }
    }

    setAccountsRowData((prev) => {
      const updated = [...prev];
      updated[params.rowIndex] = { ...data };

      setSharedData((s) => ({
        ...s,
        accountsTable: {
          rowData: updated,
          colDefs: accountsColDefs,
        },
      }));

      return updated;
    });
  }, []);


  /* =====================================================
     BALANCE SHEET (DERIVED)
  ===================================================== */
  const assetRows = useMemo(
    () => accountsRowData.filter((row) => row.type === "Asset"),
    [accountsRowData]
  );

  const debtRows = useMemo(
    () => accountsRowData.filter((row) => row.type === "Debt"),
    [accountsRowData]
  );

  const assetsTotal = useMemo(
    () => assetRows.reduce((sum, r) => sum + parseAmount(r.balance), 0),
    [assetRows]
  );

  const debtsTotal = useMemo(
    () => debtRows.reduce((sum, r) => sum + parseAmount(r.balance), 0),
    [debtRows]
  );

  const netWorth = assetsTotal - debtsTotal;

  const usdFormatter = (params) => {
    const value = Number(params.value);
    if (isNaN(value)) return "$0.00";

    return `$${value.toFixed(2)}`;
  };


  /* =====================================================
     NOTES
  ===================================================== */
  const handleNoteChange = (value) => {
    updateNote("monthlyExpenses", value);
  };

  /* =====================================================
     RENDER
  ===================================================== */
  return (
    <MDBox>
      <AppBar position="static">
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
          <Tab icon={<Icon>table_view</Icon>} label="Accounts" />
          <Tab icon={<Icon>account_balance</Icon>} label="Balance Sheet" />
        </Tabs>
      </AppBar>

      <MDBox p={4}>
        {/* ===================== ACCOUNTS ===================== */}
        {tabValue === 0 && (
          <MDBox mb={6}>
            <MDBox display="flex" justifyContent="space-between" mb={2}>
              <MDTypography variant="h5">Accounts</MDTypography>

              <MDButton color="dark" onClick={handleAddAccount}>
                <Icon>add</Icon>&nbsp;Add Account
              </MDButton>
            </MDBox>

            <div className="ag-theme-material" style={{ height: 400 }}>
              <AgGridReact
                rowData={accountsRowData}
                columnDefs={accountsColDefs}
                defaultColDef={{ flex: 1, resizable: true }}
                editType="fullRow"
                onCellValueChanged={handleAccountsChange}
              />
            </div>
          </MDBox>
        )}

        {/* ===================== BALANCE SHEET ===================== */}
        {tabValue === 1 && (
          <MDBox>
            {/* NET WORTH */}
            <MDBox mb={4}>
              <table width="100%">
                <tbody>
                  <tr style={{ fontWeight: "bold", fontSize: "18px" }}>
                    <td>Net Worth</td>
                    <td align="right">
                      {currencyFormatter(netWorth, "$")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </MDBox>

            {/* ASSETS GRID */}
            <MDBox mb={6}>
              <MDTypography variant="h5">Assets</MDTypography>
              <MDTypography variant="button" color="text">
                Lets discuss your assets.
              </MDTypography>
              <div className="ag-theme-material" style={{ height: 400 }}>
                <AgGridReact
                  rowData={assetRows}
                  defaultColDef={{
                    flex: 1,
                    resizable: true,
                  }}
                  columnDefs={[
                    {
                      field: "category", headerName: "Asset",
                      cellStyle: (params) => ({
                        color: params.node.rowPinned ? "black" : "red",
                        fontWeight: params.node.rowPinned ? "bold" : "normal",
                      }),
                    },
                    {
                      field: "balance",
                      headerName: "Balance",
                      valueFormatter: usdFormatter,
                      cellStyle: (params) => ({
                        textAlign: "right",
                        color: params.node.rowPinned ? "red" : "red",
                        fontWeight: params.node.rowPinned ? "bold" : "normal",
                      }),
                    },
                  ]}
                  pinnedTopRowData={[
                    {
                      category: "Total Assets", balance: assetsTotal,
                    },
                  ]}
                  getRowStyle={(params) =>
                    params.node.rowPinned
                      ? { fontWeight: "bold", background: "#f5f7fa" }
                      : null
                  }
                />
              </div>
            </MDBox>

            {/* DEBTS GRID */}
            <MDBox>
              <MDTypography variant="h5">Debts</MDTypography>
              <MDTypography variant="button" color="text">
                Lets discuss your debt.
              </MDTypography>
              <div className="ag-theme-material" style={{ height: 400 }}>
                <AgGridReact
                  rowData={debtRows}
                  defaultColDef={{
                    flex: 1,
                    resizable: true,
                  }}
                  columnDefs={[
                    {
                      field: "category", headerName: "Debt",
                      cellStyle: (params) => ({
                        color: params.node.rowPinned ? "black" : "red",
                        fontWeight: params.node.rowPinned ? "bold" : "normal",
                      }),
                    },
                    {
                      field: "balance",
                      headerName: "Balance",
                      valueFormatter: usdFormatter,
                      cellStyle: (params) => ({
                        textAlign: "right",
                        color: params.node.rowPinned ? "red" : "red",
                        fontWeight: params.node.rowPinned ? "bold" : "normal",
                      }),
                    },
                  ]}
                  pinnedTopRowData={[
                    {
                      category: "Total Debts", balance: debtsTotal,
                      cellStyle: { color: "black" },
                    },
                  ]}
                  getRowStyle={(params) =>
                    params.node.rowPinned
                      ? { fontWeight: "bold", background: "#f5f7fa" }
                      : null
                  }
                />

              </div>
            </MDBox>
          </MDBox>
        )}


        <Divider sx={{ my: 4 }} />

        {/* ===================== NOTES ===================== */}
        <MDBox>
          <MDTypography variant="h6">Notes</MDTypography>
          <MDTypography variant="button" color="text">
            Add any additional notes about your Savings / Debts
          </MDTypography>

          <MDBox mt={2}>
            <MDEditor
              value={sharedData?.notes?.monthlyExpenses || ""}
              onChange={handleNoteChange}
            />
          </MDBox>
        </MDBox>
      </MDBox>
    </MDBox>
  );
}

DebtTable.propTypes = {
  data: PropTypes.object,
};



export default DebtTable;
