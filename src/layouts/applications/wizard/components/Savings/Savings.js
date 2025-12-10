/**
=========================================================
* Material Dashboard 2 PRO React - v2.2.1
=========================================================
*/
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import TableCell from "layouts/pages/account/settings/components/TableCell";
import FormField from "../FormField";
import MDButton from "components/MDButton";
import { AppBar, Autocomplete, Divider, Grid, Icon, Tab, Tabs } from "@mui/material";
import { AgGridReact } from "ag-grid-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import colors from "assets/theme/base/colors";
import borders from "assets/theme/base/borders";
import boxShadows from "assets/theme/base/boxShadows";
import rgba from "assets/theme/functions/rgba";
import MDInput from "components/MDInput";
import AccountsTimeline from "./components/AccountsTimeline";
import { currencyFormatter } from "helpers/currencyFormatter";

import PropTypes from "prop-types";
import { transFormSavingsData } from "./helpers/transformSavingsData";
import { transformDebtData } from "./helpers/transformDebtData";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import MDEditor from "components/MDEditor";

/**
 * DebtTable.jsx
 *
 * - Fixed: onCellValueChanged handlers now update local state (rowData)
 * - Fixed: onCellValueChanged saves updated rowData into sharedData (so persistence across navigation)
 * - Pinned totals row remains functional
 *
 * Replace your existing file with this exact code.
 */

function DebtTable(data) {
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0);
  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  // transformDebtData should return an array of rows (debtTableData)
  const { debtTableData } = useMemo(() => {
    return transformDebtData(data?.data);
  }, [data]);

  // initialize with sharedData saved rows if available, else use transformed data
  const initialRowData = sharedData?.debtTableData?.rowData?.length
    ? sharedData.debtTableData.rowData
    : debtTableData ?? [];

  // Row Data: The data to be displayed.
  const [rowData, setRowData] = useState(initialRowData);

  // Column Definitions: Defines & controls grid columns.
  const [colDefs, setColDefs] = useState([
    {
      field: "name",
      headerName: "Assets",
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
    },
    {
      field: "balance",
      headerName: "Balance",
      editable: true,
      cellClass: "currency-cell",
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
    },
  ]);

  useEffect(() => {
    // Filter columns dynamically based on rowData fields
    const filteredColDefs = colDefs.filter((col) =>
      rowData?.some((row) => row.hasOwnProperty(col.field))
    );
    setColDefs(filteredColDefs);
    // we intentionally do not include colDefs in dependency to avoid loop
    // the filtered colDefs will update when rowData changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowData]);

  const handleNoteChange = (value) => {
    updateNote("income", value);
  };

  // Save grid state callback (if you need to capture AG Grid state object)
  const onStateUpdated = useCallback(
    (params) => {
      setSharedData((prev) => ({
        ...prev,
        debtTableData: {
          state: params.state,
          colDefs: colDefs,
          rowData: rowData,
        },
      }));
    },
    [colDefs, rowData, setSharedData]
  );

  // Auto-generates a pinned bottom row with totals for numeric columns
  const generateTotalsRow = useCallback((rowDataArg, colDefsArg) => {
    const totalsRow = {};

    colDefsArg.forEach((col) => {
      const field = col.field;

      const isNumeric =
        rowDataArg.some((row) => {
          const value = parseFloat(String(row[field] ?? "").replace(/[^0-9.-]/g, ""));
          return !isNaN(value);
        });

      if (isNumeric) {
        const sum = rowDataArg.reduce((sumAcc, row) => {
          const val = parseFloat(String(row[field] ?? "").replace(/[^0-9.-]/g, ""));
          return sumAcc + (isNaN(val) ? 0 : val);
        }, 0);

        totalsRow[field] = currencyFormatter(sum, "$");
      } else {
        totalsRow[field] = field === "account" || field === "name" ? "Total" : "";
      }
    });

    return [totalsRow];
  }, []);

  const pinnedBottomRowData = useMemo(() => generateTotalsRow(rowData, colDefs), [rowData, colDefs, generateTotalsRow]);

  // ---------------------------
  // Auto-save handler for Debt grid
  // ---------------------------
  const handleDebtCellChange = useCallback(
    (params) => {
      // params.data is the full row after the edit
      // we update local state (rowData) and persist into sharedData
      setRowData((prev) => {
        const updated = [...prev];
        updated[params.rowIndex] = params.data;
        // persist into sharedData
        setSharedData((sPrev) => ({
          ...sPrev,
          debtTableData: {
            ...sPrev.debtTableData,
            rowData: updated,
            colDefs: colDefs,
          },
        }));
        return updated;
      });
    },
    [colDefs, setSharedData]
  );

  // ---------------------------
  // RENDER
  // ---------------------------
  return (
    <MDBox>
      <AppBar position="static">
        <Tabs
          sx={{
            maxWidth: "unset !important",
            minWidth: "unset !important",
            minHeight: "unset !important",
            width: "100%",
            alignSelf: "center",
          }}
          slotProps={{ indicator: { height: 5 } }}
          orientation={tabsOrientation}
          value={tabValue}
          onChange={handleSetTabValue}
        >
          <Tab
            label="Accounts"
            icon={
              <Icon fontSize="small" sx={{ mt: -0.25 }}>
                home
              </Icon>
            }
          />
          <Tab
            label="Balance Sheet"
            icon={
              <Icon fontSize="small" sx={{ mt: -0.25 }}>
                email
              </Icon>
            }
          />
        </Tabs>
      </AppBar>

      <MDBox display="flex" sx={{ flexDirection: "column" }}>
        <Grid container>
          <Grid item xs={12} md={12} lg={12}>
            <MDBox minHeight={300} p={4}>
              {tabValue == 0 && (
                <MDBox>
                  <MDBox
                    lineHeight={0}
                    sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}
                  >
                    <MDBox>
                      <MDTypography variant="h5">Accounts</MDTypography>
                      <MDTypography variant="button" color="text">
                        Let us know the source of your income. Do you have a spouse?
                      </MDTypography>
                    </MDBox>

                    <MDBox pl={1}>
                      <MDButton color="dark" style={{ backgroundColor: "#454545" }}>
                        <Icon sx={{ fontWeight: "bold" }}>add</Icon>
                        &nbsp;&nbsp;Account
                      </MDButton>
                    </MDBox>
                  </MDBox>
                  <MDBox mt={2}>
                    <MDBox mt={1.625}>
                      <AccountsTable accounts={data?.data} />
                    </MDBox>
                  </MDBox>
                </MDBox>
              )}

              {tabValue == 1 && (
                <MDBox mt={-4}>
                  <MDBox>
                    <MDBox
                      lineHeight={0}
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <MDBox mb={4} mt={4}>
                        <MDTypography variant="h5">Debt</MDTypography>
                        <MDTypography variant="button" color="text">
                          Lets discuss your debt.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                    <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
                      <AgGridReact
                        pinnedBottomRowData={pinnedBottomRowData}
                        gridOptions={{
                          defaultColDef: { flex: 1 },
                          editType: "fullRow",
                        }}
                        rowData={rowData}
                        columnDefs={colDefs}
                        onCellValueChanged={handleDebtCellChange}
                        onStateUpdated={onStateUpdated}
                      />
                    </div>
                  </MDBox>
                </MDBox>
              )}
              <Divider sx={{ marginY: 4 }} />
              <MDBox>
                <MDTypography variant="h6">Notes</MDTypography>
                <MDTypography variant="button" color="text">
                  Add any additional notes about your Savings/Debt here.
                </MDTypography>
                <MDBox mt={2}>
                  <MDEditor value={sharedData.notes.monthlyExpenses || ""} onChange={handleNoteChange} />
                </MDBox>
              </MDBox>
            </MDBox>
          </Grid>
        </Grid>
      </MDBox>
    </MDBox>
  );
}

/**
 * AccountsTable (Savings) — same pattern: update local state + save to sharedData
 */
function AccountsTable({ accounts }) {
  const { sharedData, setSharedData } = useSharedDataContext();

  const { savingsTableData } = useMemo(() => {
    return transFormSavingsData(accounts);
  }, [accounts]);

  // initialize with saved sharedData if present
  const initialRowData = sharedData?.savingsTableData?.rowData?.length
    ? sharedData.savingsTableData.rowData
    : savingsTableData || [];

  const [rowData, setRowData] = useState(initialRowData);

  const [colDefs, setColDefs] = useState([
    {
      field: "account",
      headerName: "Account Name",
      headerClass: "header-gray",
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
    },
    {
      field: "balance",
      headerName: "Balance",
      editable: true,
      cellClass: "currency-cell",
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
    },
  ]);

  useEffect(() => {
    const filteredColDefs = colDefs.filter((col) =>
      rowData?.some((row) => row.hasOwnProperty(col.field))
    );
    setColDefs(filteredColDefs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowData]);

  const generateTotalsRow = (rowDataArg, colDefsArg) => {
    const totalsRow = {};

    colDefsArg.forEach((col) => {
      const field = col.field;

      const isNumeric =
        rowDataArg.some((row) => {
          const value = parseFloat(String(row[field] ?? "").replace(/[^0-9.-]/g, ""));
          return !isNaN(value);
        });

      if (isNumeric) {
        const sum = rowDataArg.reduce((sumAcc, row) => {
          const val = parseFloat(String(row[field] ?? "").replace(/[^0-9.-]/g, ""));
          return sumAcc + (isNaN(val) ? 0 : val);
        }, 0);

        totalsRow[field] = currencyFormatter(sum, "$");
      } else {
        totalsRow[field] = field === "account" || field === "name" ? "Total" : "";
      }
    });

    return [totalsRow];
  };

  const pinnedBottomRowData = useMemo(() => generateTotalsRow(rowData, colDefs), [rowData, colDefs]);

  // Auto-save handler for Accounts (savings) grid
  const handleSavingsCellChange = useCallback(
    (params) => {
      setRowData((prev) => {
        const updated = [...prev];
        updated[params.rowIndex] = params.data;

        // persist to sharedData
        setSharedData((sPrev) => ({
          ...sPrev,
          savingsTableData: {
            ...sPrev.savingsTableData,
            rowData: updated,
            colDefs: colDefs,
          },
        }));

        return updated;
      });
    },
    [colDefs, setSharedData]
  );

  return (
    <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
      <AgGridReact
        pinnedBottomRowData={pinnedBottomRowData}
        gridOptions={{
          defaultColDef: { flex: 1 },
          editType: "fullRow",
        }}
        rowData={rowData}
        columnDefs={colDefs}
        onCellValueChanged={handleSavingsCellChange}
      />
    </div>
  );
}

const removeDollarSymbol = (value) => {
  if (typeof value === "string") {
    return value.replace("$", "").trim();
  }
  return value;
};

export default DebtTable;

DebtTable.propTypes = {
  data: PropTypes.object,
};

AccountsTable.propTypes = {
  accounts: PropTypes.array,
};
