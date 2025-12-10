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
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDAvatar from "components/MDAvatar";
import MDButton from "components/MDButton";

// Wizard application components
import FormField from "layouts/applications/wizard/components/FormField";

// Images
import team2 from "assets/images/team-2.jpg";
import { Switch } from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";

import { AgGridReact } from "ag-grid-react"; // React Data Grid Component
import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the Data Grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the Data Grid
import "ag-grid-community/styles/ag-theme-material.css";
import "./styles.css";

import PropTypes from "prop-types";
import { transformAnnualExpenses } from "./helpers/transformAnnualExpenses";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import { updateAnnualExpense } from "authentication/hooks/useUpdateAnnualExpense";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { useUpdateAnnualExpense } from "authentication/hooks/useUpdateAnnualExpense";
import { currencyFormatter } from "helpers/currencyFormatter";
import { Divider } from "@mui/material";
import MDEditor from "components/MDEditor";

import ScenarioHeader from "../MonthlyExpenses/helpers/ScenarioHeader";

function AnnualExpenses(data) {
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  const [authController] = useAuthenticationProvider();
  const { mutate: updateAnnualExpense, loading } = useUpdateAnnualExpense();
  const [pinnedBottomRowData, setPinnedBottomRowData] = useState([]);

  const { annualExpensesTableData } = useMemo(() => {
    return transformAnnualExpenses(data?.data);
  }, [data?.data]);
  // Row Data: The data to be displayed.
  const [rowData, setRowData] = useState(() => {
    return sharedData.annualExpensesTableData?.rowData?.length
      ? sharedData.annualExpensesTableData.rowData
      : annualExpensesTableData;
  });


  const deleteScenario = (scenarioField) => {
    setColDefs((prev) => prev.filter((col) => col.field !== scenarioField));

    setRowData((prev) =>
      prev.map((row) => {
        const updated = { ...row };
        delete updated[scenarioField];
        return updated;
      })
    );
  };
  // Column Definitions: Defines & controls grid columns.
  const [colDefs, setColDefs] = useState([
    {
      field: "expense", headerName: "Expenses", editable: true,
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
    },
    {
      field: "group",
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
      maxWidth: 100,
      cellStyle: (params) => {
        if (params.value === "purple") {
          //mark police cells as red
          return {
            backgroundColor: "#b990e8",
          };
        }
        return null;
      },
    },
    {
      field: "actual", editable: true,
      headerName: "Actual",
      headerClass: "header-gray",
      editable: true,
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },

      valueFormatter: (params) => {
        if (params.node.rowPinned === "top") {
          return params.colDef.headerName + "...";
        } else if (params.data.actual) {
          // Remove non-numeric characters and parse the string to a number
          const numericValue = Number(String(params.data.actual).replace(/[^0-9.-]+/g, ""));
          return currencyFormatter(numericValue, "$").toString();
        }
        return "";
      },
    },
    {
      field: "scenario1", headerName: "Scenario 1", headerClass: "header-gray", editable: true,
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
      headerComponent: (props) => (
        <ScenarioHeader {...props} deleteScenario={deleteScenario} />
      ),
    },
    {
      field: "scenario2", headerName: "Scenario 2", headerClass: "header-gray", editable: true,
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
      headerComponent: (props) => (
        <ScenarioHeader {...props} deleteScenario={deleteScenario} />
      ),
    },
  ]);

  useEffect(() => {
    // Filter columns dynamically based on rowData fields
    const filteredColDefs = colDefs.filter((col) =>
      rowData?.some((row) => row.hasOwnProperty(col.field))
    );
    setColDefs(filteredColDefs);
  }, [rowData]);

  const handleAnnualExpenseUpdate = async (updatedExpense) => {
    try {
      if (!updatedExpense?.data?.id) {
        return;
      } else {
        updateAnnualExpense({
          id: updatedExpense.data.id,
          updatedAnnualExpense: {
            originalKey: updatedExpense.data.expense,
            updatedValue: updatedExpense.newValue,
          },
          userId: authController?.user?.id,
          scenarioId: updatedExpense?.data?.scenarioId,
        });
      }
    } catch { }
  };

  const addScenario = () => {
    const existing = colDefs.filter((c) => c.field.includes("scenario")).length;

    if (existing >= 2) {
      alert("You can only add 2 scenarios.");
      return;
    }

    const newScenarioField = existing === 0 ? "scenario1" : "scenario2";

    setColDefs((prev) => [
      ...prev,
      {
        field: newScenarioField,
        headerName: `Scenario ${existing + 1}`,
        headerClass: "header-gray",
        editable: true,
        headerComponent: (props) => (
          <ScenarioHeader {...props} deleteScenario={deleteScenario} />
        ),
      },
    ]);

    setRowData((prev) =>
      prev.map((row) => ({
        ...row,
        [newScenarioField]: "",
      }))
    );
  };

  const onStateUpdated = useCallback((params) => {
    setSharedData((prev) => {
      return {
        ...prev,
        annualExpensesTableData: {
          state: params.state,
          colDefs: colDefs,
          rowData: rowData,
        },
      };
    });
  }, []);

  const handleNoteChange = (value) => {
    updateNote("annualExpenses", value);
  };

  const calculateTotalsRow = useCallback(() => {
    // Collect all numeric columns except text columns
    const numericFields = colDefs
      .map((c) => c.field)
      .filter((f) => !["expense", "group"].includes(f));

    const totals = { expense: "Total", group: "" };

    numericFields.forEach((field) => {
      const sum = rowData.reduce((acc, row) => {
        const num = Number(String(row[field]).replace(/[^0-9.-]+/g, ""));
        return acc + (isNaN(num) ? 0 : num);
      }, 0);
      totals[field] = currencyFormatter(sum, "$");
    });

    return totals;
  }, [rowData, colDefs]);

  useEffect(() => {
    setPinnedBottomRowData([calculateTotalsRow()]);
  }, [rowData, colDefs, calculateTotalsRow]);

  const handleAddIncome = () => {
    setRowData(prev => [
      ...prev,
      {
        expense: "",
        actual: "",
        scenario1: prev[0]?.scenario1 !== undefined ? "" : undefined,
        scenario2: prev[0]?.scenario2 !== undefined ? "" : undefined,
      }
    ]);
  };
  // auto add the data
  useEffect(() => {
    setSharedData(prev => ({
      ...prev,
      annualExpensesTableData: {
        rowData,
        colDefs,
        state: prev.annualExpensesTableData?.state || {}
      },
    }));
  }, [rowData, colDefs]);


  return (
    <MDBox>
      <MDBox textAlign="center" mx="auto" my={4}>
        <MDBox mb={1}>
          <MDTypography variant="h5" fontWeight="regular">
            Let&apos;s talk about your monthly expenses!
          </MDTypography>
        </MDBox>
        <MDTypography variant="body2" color="text">
          Let us know what you do. Start by filling out the designated form below to begin.
        </MDTypography>
      </MDBox>
      <MDBox pl={1} mb={4} display="flex" sx={{ display: "flex", justifyContent: "flex-end" }}>
        <MDBox pl={1}>
          <MDButton
            onClick={() => handleAddIncome()}
            color="dark"
            style={{ backgroundColor: "#454545" }}
          >
            <Icon sx={{ fontWeight: "bold" }}>add</Icon>
            &nbsp;&nbsp;New Expense
          </MDButton>
        </MDBox>
        <MDBox pl={1}>
          <MDButton color="dark" style={{ backgroundColor: "#454545" }} onClick={addScenario}>
            <Icon sx={{ fontWeight: "bold" }}>add</Icon>
            &nbsp;&nbsp;New Scenario
          </MDButton>
        </MDBox>
      </MDBox>
      <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
        <AgGridReact
          gridOptions={{
            defaultColDef: {
              flex: 1,
              cellDataType: false,
            },
          }}
          rowData={rowData}
          columnDefs={colDefs}
          pinnedBottomRowData={pinnedBottomRowData}
          onStateUpdated={onStateUpdated}
          onCellValueChanged={(params) => {
            setRowData((prev) => {
              const updated = [...prev];
              updated[params.rowIndex] = params.data;
              return updated;
            });
          }}

        />

      </div>

      <Divider sx={{ marginY: 4 }} />
      <MDBox>
        <MDTypography variant="h6">Notes</MDTypography>
        <MDTypography variant="button" color="text">
          Add any additional notes about your annual expenses here.
        </MDTypography>
        <MDBox mt={2}>
          <MDEditor value={sharedData.notes.annualExpenses || ""} onChange={handleNoteChange} />
        </MDBox>
      </MDBox>
    </MDBox>
  );
}

export default AnnualExpenses;

AnnualExpenses.propTypes = {
  data: PropTypes.object,
};
