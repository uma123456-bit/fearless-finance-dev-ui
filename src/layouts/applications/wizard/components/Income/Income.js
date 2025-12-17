
import PropTypes from "prop-types";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import { Divider, Switch } from "@mui/material";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import MDEditor from "components/MDEditor";

import ScenarioHeader from "../MonthlyExpenses/helpers/ScenarioHeader";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";

import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import { currencyFormatter } from "helpers/currencyFormatter";
import { incomeTransformData } from "./helpers/transformData";

function Income(props) {
  const { data } = props;
  const gridRef = useRef(null);
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  const [totalRow, setTotalRow] = useState({});

  const { incomeTableData, spouseIncomeTableData, isMarried } = useMemo(
    () => incomeTransformData(data),
    [data]
  );

  const [hasSpouse, setHasSpouse] = useState(isMarried);

  // ------------------------------
  //  SHARED SCENARIOS STATE
  // ------------------------------
  const [scenarioFields, setScenarioFields] = useState(() => {
    const base = [];
    if (incomeTableData[0]?.scenario1 !== undefined) base.push("scenario1");
    if (incomeTableData[0]?.scenario2 !== undefined) base.push("scenario2");
    return base;
  });

  // ------------------------------
  // Income Table State
  // ------------------------------
  // const [incomeRows, setIncomeRows] = useState(incomeTableData ?? []);
  const [incomeRows, setIncomeRows] = useState(() => {
    return sharedData.incomeTableData?.rowData?.length
      ? sharedData.incomeTableData.rowData
      : incomeTableData;
  });
  const baseColumns = [
    {
      field: "income", headerName: "Income", editable: true,
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
    },
    {
      field: "default",
      headerName: "Default",
      editable: true,
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
      valueFormatter: (params) => {
        if (!params.value) return "";
        const numericValue = Number(String(params.value).replace(/[^0-9.-]+/g, ""));
        return currencyFormatter(numericValue, "$");
      },
    },
  ];

  // ------------------------------
  // Generate dynamic columnDefs based on shared scenarioFields
  // ------------------------------
  const colDefs = useMemo(() => {
    const scenarioCols = scenarioFields.map((field, index) => ({
      field,
      editable: true,
      headerName: `Scenario ${index + 1}`,
      headerClass: "header-gray",
      cellClassRules: {
        "bold-total": (params) => params.node.rowPinned === "bottom",
      },
      headerComponent: (props) => (
        <ScenarioHeader {...props} deleteScenario={() => handleDeleteScenario(field)} />
      ),
    }));

    return [...baseColumns, ...scenarioCols];
  }, [scenarioFields]);

  // ------------------------------
  // Add Scenario
  // ------------------------------
  const handleAddScenario = () => {
    if (scenarioFields.length >= 2) {
      alert("You can only add 2 scenarios.");
      return;
    }

    const newScenario = scenarioFields.length === 0 ? "scenario1" : "scenario2";

    setScenarioFields((prev) => [...prev, newScenario]);

    setIncomeRows((prev) =>
      prev.map((r) => ({
        ...r,
        [newScenario]: "",
      }))
    );
  };

  // ------------------------------
  // Delete Scenario (syncs with spouse)
  // ------------------------------
  const handleDeleteScenario = (scenarioField) => {
    setScenarioFields((prev) => prev.filter((f) => f !== scenarioField));

    setIncomeRows((prev) =>
      prev.map((r) => {
        const updated = { ...r };
        delete updated[scenarioField];
        return updated;
      })
    );
  };

  // ------------------------------
  // Add an empty income row
  // ------------------------------
  const handleAddIncome = () => {
    const newRow = {
      income: "",
      default: "",
    };

    scenarioFields.forEach((s) => (newRow[s] = ""));

    setIncomeRows((prev) => [...prev, newRow]);
  };

  const calculateTotals = useCallback(() => {
    const totals = {};

    // Loop through all columns
    colDefs.forEach((col) => {
      if (col.field === "income") {
        totals[col.field] = "Total";
        return;
      }

      // Sum only numeric fields
      const sum = incomeRows.reduce((acc, row) => {
        const val = Number(String(row[col.field] || "").replace(/[^0-9.-]+/g, ""));
        return acc + (isNaN(val) ? 0 : val);
      }, 0);

      totals[col.field] = currencyFormatter(sum, "$");
    });

    setTotalRow(totals);
  }, [colDefs, incomeRows]);

  useEffect(() => {
    calculateTotals();
  }, [incomeRows, scenarioFields]);

  useEffect(() => {
    setSharedData((prev) => ({
      ...prev,
      incomeRows: incomeRows
    }));
  }, [incomeRows]);
  // Auto-save row data & column definitions into Shared Provider
  useEffect(() => {
    setSharedData((prev) => ({
      ...prev,
      incomeTableData: {
        rowData: incomeRows,
        colDefs: colDefs,
      },
    }));
  }, [incomeRows, colDefs]);

  return (
    <MDBox minHeight={300} p={4}>
      {/* Header */}
      <MDBox display="flex" justifyContent="space-between">
        <MDBox>
          <MDTypography variant="h5">Sources of Income</MDTypography>
          <MDTypography variant="button" color="text">
            Let us know the source of your income.
          </MDTypography>
        </MDBox>


        <MDBox pl={1} mb={4} display="flex" sx={{ display: "flex", justifyContent: "flex-end" }}>
          <MDButton onClick={handleAddScenario} color="dark" sx={{ ml: 1 }}>
            <Icon>add</Icon>&nbsp;Add Scenario
          </MDButton>

          <MDButton onClick={handleAddIncome} color="dark" sx={{ ml: 1 }} style={{ backgroundColor: "#454545" }} >
            <Icon>add</Icon>&nbsp;Income
          </MDButton>
        </MDBox>
      </MDBox>

      {/* Income Table */}
      <MDBox mt={3} className="ag-theme-material" style={{ width: "100%", height: 500 }}>
        <AgGridReact
          rowData={incomeRows}
          columnDefs={colDefs}
          pinnedBottomRowData={[totalRow]}
          gridOptions={{ defaultColDef: { flex: 1 } }}
          onCellValueChanged={(params) => {
            // Update local table state
            setIncomeRows((prev) => {
              const updated = [...prev];
              updated[params.rowIndex] = params.data;
              return updated;
            });
          }}
        />

      </MDBox>

      {/* Spouse Toggle */}
      <Grid container spacing={2} mt={3}>
        <Grid item xs={12} sm={6}>
          <MDBox display="flex" alignItems="center">
            <Switch checked={hasSpouse} onChange={() => setHasSpouse((p) => !p)} />
            <MDTypography variant="button" color="text">
              Do you have a spouse?
            </MDTypography>
          </MDBox>
        </Grid>
      </Grid>

      {/* SPOUSE INCOME TABLE */}
      {hasSpouse && (
        <>
          <Divider sx={{ my: 4 }} />

          <SpouseIncome
            spouseData={spouseIncomeTableData?.rows ?? spouseIncomeTableData}
            scenarioFields={scenarioFields}
          />

        </>
      )}

      <Divider sx={{ my: 4 }} />

      {/* Notes */}
      <MDTypography variant="h6">Notes</MDTypography>
      <MDEditor value={sharedData.notes.income || ""} onChange={(v) => updateNote("income", v)} />
    </MDBox>
  );
}

// ------------------------------------------------------
// SPOUSE INCOME — Always follows parent scenario state
// ------------------------------------------------------
function SpouseIncome({ spouseData, scenarioFields }) {
  const [rows, setRows] = useState(spouseData);

  useEffect(() => setRows(spouseData), [spouseData]);

  const baseColumns = [
    { field: "income", headerName: "Income", editable: true },
    { field: "default", headerName: "Default", editable: true },
  ];

  const colDefs = useMemo(() => {
    return [
      ...baseColumns,
      ...scenarioFields.map((field, idx) => ({
        field,
        headerName: `Scenario ${idx + 1}`,
        editable: true,
      })),
    ];
  }, [scenarioFields]);

  const handleAddIncome = () => {
    const row = {
      income: "",
      default: "",
    };
    scenarioFields.forEach((f) => (row[f] = ""));
    setRows((prev) => [...prev, row]);
  };

  return (
    <MDBox>
      <MDTypography variant="h5">Spouse Income</MDTypography>

      <MDBox pl={1} mb={4} display="flex" sx={{ display: "flex", justifyContent: "flex-end" }}>
        <MDButton onClick={handleAddIncome} color="dark" style={{ backgroundColor: "#454545" }}>
          <Icon>add</Icon>&nbsp;Income
        </MDButton>
      </MDBox>

      <div className="ag-theme-material" style={{ width: "100%", height: 400 }}>
        <AgGridReact
          rowData={rows}
          columnDefs={colDefs}
          gridOptions={{ defaultColDef: { flex: 1 } }}
        />
      </div>
    </MDBox>
  );
}

Income.propTypes = { data: PropTypes.object };
SpouseIncome.propTypes = {
  spouseData: PropTypes.array,
  scenarioFields: PropTypes.array,
};

export default Income;
