import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import { Divider, Icon } from "@mui/material";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import ScenarioHeader from "../../MonthlyExpenses/helpers/ScenarioHeader";
import { currencyFormatter } from "helpers/currencyFormatter";

export default function IncomeTable({
  title,
  tableData,
  sharedKey,
  onUpdateRow,
  sharedData,
  setSharedData
}) {
  const gridRef = useRef(null);
  const [rowData, setRowData] = useState(tableData ?? []);

  // Detect scenario fields
  const scenarios = useMemo(() => {
    let count = 0;
    if (rowData[0]?.scenario1 !== undefined) count++;
    if (rowData[0]?.scenario2 !== undefined) count++;
    return count;
  }, [rowData]);

  // Base columns
  const baseColumns = [
    { field: "income", headerName: "Income", editable: true },
    {
      field: "default",
      headerName: "Default",
      editable: true,
      headerClass: "header-gray",
      valueFormatter: params => {
        if (params?.data?.default) {
          const numeric = Number(String(params.data.default).replace(/[^0-9.-]+/g, ""));
          return currencyFormatter(numeric, "$");
        }
      }
    }
  ];

  // Generate scenario columns dynamically
  const scenarioColumns = [...Array(scenarios)].map((_, i) => {
    const field = `scenario${i + 1}`;
    return {
      field,
      headerName: `Scenario ${i + 1}`,
      editable: true,
      headerClass: "header-gray",
      headerComponent: props => (
        <ScenarioHeader {...props} deleteScenario={deleteScenario} />
      ),
    };
  });

  const [colDefs, setColDefs] = useState([...baseColumns, ...scenarioColumns]);

  // Delete a scenario column
  function deleteScenario(field) {
    setColDefs(prev => prev.filter(col => col.field !== field));
    setRowData(prev =>
      prev.map(row => {
        const clone = { ...row };
        delete clone[field];
        return clone;
      })
    );
  }

  // Add a new income row
  function handleAddIncome() {
    const newRow = {
      income: "",
      default: "",
      scenario1: rowData[0]?.scenario1 !== undefined ? "" : undefined,
      scenario2: rowData[0]?.scenario2 !== undefined ? "" : undefined,
    };
    setRowData(prev => [...prev, newRow]);
  }

  // Add Scenario
  function handleAddScenario() {
    const count = scenarios;
    if (count >= 2) {
      alert("Only 2 scenarios allowed.");
      return;
    }

    const newField = `scenario${count + 1}`;

    // Add column
    setColDefs(prev => [
      ...prev,
      {
        field: newField,
        headerName: `Scenario ${count + 1}`,
        editable: true,
        headerComponent: props => (
          <ScenarioHeader {...props} deleteScenario={deleteScenario} />
        ),
      }
    ]);

    // Add field to each row
    setRowData(prev => prev.map(r => ({ ...r, [newField]: "" })));
  }

  // Sync with sharedData
  const onStateUpdated = useCallback(
    params => {
      setSharedData(prev => ({
        ...prev,
        [sharedKey]: { rowData, colDefs, state: params.state }
      }));
    },
    [rowData, colDefs]
  );

  return (
    <MDBox mb={4}>
      <MDTypography variant="h6">{title}</MDTypography>

      <MDBox display="flex" flexDirection="row" justifyContent="flex-end" mb={1}>
        <MDButton color="dark" onClick={handleAddScenario}>
          <Icon>add</Icon>&nbsp;Add Scenario
        </MDButton>
        <MDBox ml={1}>
          <MDButton color="dark" onClick={handleAddIncome} style={{ background: "#454545" }}>
            <Icon>add</Icon>&nbsp;Income
          </MDButton>
        </MDBox>
      </MDBox>

      <div className="ag-theme-material" style={{ width: "100%", height: 500 }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={colDefs}
          gridOptions={{ defaultColDef: { flex: 1 } }}
          onCellValueChanged={onUpdateRow}
          onStateUpdated={onStateUpdated}
          suppressColumnMoveAnimation={true}
        />
      </div>

      <Divider sx={{ mt: 4 }} />
    </MDBox>
  );
}
