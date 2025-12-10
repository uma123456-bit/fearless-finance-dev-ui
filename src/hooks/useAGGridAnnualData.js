import React, { useState } from "react";

const useAGGridAnnualData = () => {
  const [rowData, setRowData] = useState([
    { expense: "Mortage", actual: 64950, scenario: 64950, group: "purple", scenario2: 64950 },
    { expense: "HOA or Heloc", actual: 33850, scenario: 33850, group: "purple", scenario2: 33850 },
    { expense: "Insurances", actual: 29600, scenario: 29600, group: "purple", scenario2: 29600 },
    { expense: "ChildCare", actual: 48890, scenario: 48890, group: "purple", scenario2: 48890 },
    {
      expense: "School Tuition",
      actual: 15774,
      scenario: 15774,
      group: "purple",
      scenario2: 15774,
    },
    { expense: "Student Loans", actual: 20675, scenario: 20675, group: "purple", scenario2: 20675 },
    {
      expense: "Other debt or loans",
      actual: 20675,
      scenario: 20675,
      group: "purple",
      scenario2: 20675,
    },
    {
      expense: "Credit Card minimums",
      actual: 20675,
      scenario: 20675,
      group: "purple",
      scenario2: 20675,
    },
    {
      expense: "Family or Legal Obligations",
      actual: 20675,
      scenario: 20675,
      group: "purple",
      scenario2: 20675,
    },
    // { expense: "", actual: "Juke", scenario: 20675, group: "green" },
  ]);

  // Column Definitions: Defines & controls grid columns.
  const [colDefs, setColDefs] = useState([
    { field: "expense", editable: false, headerName: "Expenses" },

    {
      field: "actual",
      headerName: "Actual",
      headerClass: "header-gray",
      //   cellStyle: (params) => {
      //     //mark police cells as red
      //     return {
      //       backgroundColor: "#f6f1f1c2",
      //     };

      //     return null;
      //   },
    },
    { field: "scenario", headerName: "Scenario", headerClass: "header-gray" },
  ]);

  const addScenario = () => {
    setColDefs((prevState) => [
      ...prevState,
      { field: "scenario2", headerName: "Scenario 2", headerClass: "header-gray" },
    ]);
  };
  return {
    rowData,
    colDefs,
    addScenario,
  };
};

export { useAGGridAnnualData };
