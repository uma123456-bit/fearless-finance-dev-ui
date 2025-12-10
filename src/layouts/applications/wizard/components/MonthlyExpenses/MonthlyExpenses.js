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
import colors from "assets/theme/base/colors";
import borders from "assets/theme/base/borders";
import boxShadows from "assets/theme/base/boxShadows";
// Material Dashboard 2 PRO React Helper Function
import rgba from "assets/theme/functions/rgba";

import PropTypes from "prop-types";
import { transformMonthlyExpenses } from "./helpers/transformMonthlyExpenses";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import { useUpdateMonthlyExpense } from "authentication/hooks/useUpdateMonthlyExpense";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { currencyFormatter } from "helpers/currencyFormatter";
import { Divider } from "@mui/material";
import MDEditor from "components/MDEditor";

import ScenarioHeader from "./helpers/ScenarioHeader";

function MonthlyExpenses(data) {
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  const { mutate: updateMonthlyExpense, loading } = useUpdateMonthlyExpense();
  const [authController] = useAuthenticationProvider();
  const [pinnedBottomRowData, setPinnedBottomRowData] = useState([]);

  const { monthlyExpensesTableData } = useMemo(() => {
    return transformMonthlyExpenses(data?.data);
  }, [data?.data]);
  // Row Data: The data to be displayed.
  const [rowData, setRowData] = useState(() => {
  return sharedData.monthlyExpensesTableData?.rowData?.length
    ? sharedData.monthlyExpensesTableData.rowData
    : monthlyExpensesTableData;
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
    field: "expense",
    headerName: "Expenses",
    cellClassRules: {
      "bold-total": (params) => params.node.rowPinned === "bottom",
    },
  },
  {
    field: "group",
    maxWidth: 100,
    cellClassRules: {
      "bold-total": (params) => params.node.rowPinned === "bottom",
    },
    cellStyle: (params) => {
      if (params.value === "green") {
        return { backgroundColor: "#33cc3344" };
      } else if (params.value === "yellow") {
        return { backgroundColor: "#ffff0044" };
      } else if (params.value === "blue") {
        return { backgroundColor: "#0000ff80" };
      }
      return null;
    },
  },
  {
    field: "actual",
    headerName: "Actual",
    headerClass: "header-gray",
    editable: true,
    cellClassRules: {
      "bold-total": (params) => params.node.rowPinned === "bottom",
    },
    valueFormatter: (params) => {
      if (params.node.rowPinned === "bottom") return params.value;
      
      const numericValue = Number(String(params.data.actual).replace(/[^0-9.-]+/g, ""));
      return currencyFormatter(numericValue, "$").toString();
    },
  },
  {
    field: "default",
    headerName: "Default",
    headerClass: "header-gray",
    editable: true,
    cellClassRules: {
      "bold-total": (params) => params.node.rowPinned === "bottom",
    },
  },
  {
    field: "scenario1",
    headerName: "Scenario 1",
    headerClass: "header-gray",
    editable: true,
    headerComponent: (props) => (
      <ScenarioHeader {...props} deleteScenario={deleteScenario} />
    ),
    cellClassRules: {
      "bold-total": (params) => params.node.rowPinned === "bottom",
    },
  },
  {
    field: "scenario2",
    headerName: "Scenario 2",
    headerClass: "header-gray",
    editable: true,
    headerComponent: (props) => (
      <ScenarioHeader {...props} deleteScenario={deleteScenario} />
    ),
    cellClassRules: {
      "bold-total": (params) => params.node.rowPinned === "bottom",
    },
  },
]);


  useEffect(() => {
    // Filter columns dynamically based on rowData fields
    const filteredColDefs = colDefs.filter(
      (col) =>
        col.field === "default" || rowData?.some((row) => row.hasOwnProperty(col.field))
    );
    setColDefs(filteredColDefs);

  }, [rowData]);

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
        monthlyExpensesTableData: {
          state: params.state,
          colDefs: colDefs,
          rowData: rowData,
        },
      };
    });
  }, []);

  const handleNoteChange = (value) => {
    updateNote("monthlyExpenses", value);
  };

  const handleMonthlyExpenseUpdate = async (updatedExpense) => {
    try {
      if (!updatedExpense?.data?.id) {
        return;
      } else {
        updateMonthlyExpense({
          id: updatedExpense.data.id,
          updatedMonthlyExpense: {
            originalKey: updatedExpense.data.expense,
            updatedValue: updatedExpense.newValue,
          },
          userId: authController?.user?.id,
          scenarioId: updatedExpense?.data?.scenarioId,
        });
      }
    } catch { }
  };

 const calculateTotals = useCallback((data, columns) => {
  const totals = {};

  columns.forEach((col) => {
    const field = col.field;

    if (field === "expense") {
      totals[field] = "Totals";
      return;
    }

    if (field === "group") {
      totals[field] = "";
      return;
    }

    // Sum numeric fields
    const sum = data.reduce((acc, row) => {
      const value = Number(String(row[field]).replace(/[^0-9.-]+/g, ""));
      return acc + (isNaN(value) ? 0 : value);
    }, 0);

    totals[field] = currencyFormatter(sum, "$");
  });

  return [totals];
}, []);

  useEffect(() => {
    const totals = calculateTotals(rowData, colDefs);
    setPinnedBottomRowData(totals);
  }, [rowData, colDefs, calculateTotals]);

  // Auto-save row data & column definitions into Shared Provider
useEffect(() => {
  setSharedData((prev) => ({
    ...prev,
    monthlyExpensesTableData: {
      rowData: rowData,
      colDefs: colDefs,
    },
  }));
}, [rowData, colDefs]);

  return (
    <MDBox>
      <MDBox width="82%" textAlign="center" mx="auto" my={4}>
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
        <MDButton color="dark" style={{ backgroundColor: "#454545" }} onClick={addScenario}>
          <Icon sx={{ fontWeight: "bold" }}>add</Icon>
          &nbsp;&nbsp;New Scenario
        </MDButton>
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
  // Update local table state
  setRowData((prev) => {
    const updated = [...prev];
    updated[params.rowIndex] = params.data;
    return updated;
  });

  // Call backend (your existing function)
  handleMonthlyExpenseUpdate(params);
}}

        />

      </div>

      <Divider sx={{ marginY: 4 }} />
      <MDBox>
        <MDTypography variant="h6">Notes</MDTypography>
        <MDTypography variant="button" color="text">
          Add any additional notes about your monthly expenses here.
        </MDTypography>
        <MDBox mt={2}>
          <MDEditor value={sharedData.notes.monthlyExpenses || ""} onChange={handleNoteChange} />
        </MDBox>
      </MDBox>
    </MDBox>
  );
}

export default MonthlyExpenses;

MonthlyExpenses.propTypes = {
  data: PropTypes.object,
};
