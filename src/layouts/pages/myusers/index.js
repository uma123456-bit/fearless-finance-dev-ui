import { Avatar, Card, Grow } from "@mui/material";
import { AgGridReact } from "ag-grid-react";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import Footer from "examples/Footer";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";
import dataTableData from "layouts/applications/data-tables/data/dataTableData";
import React, { use, useCallback, useEffect, useState } from "react";

import styles from "./table.module.css";

import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the Data Grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the Data Grid
import "ag-grid-community/styles/ag-theme-material.css";
import { getUsers } from "authentication/helpers/users";
import { useGetUsers } from "authentication/hooks/useGetUsers";
import { ContactCellRenderer } from "./components/CellRenderer/CellRenderer";

const Myusers = () => {
  const users = useGetUsers();
  useEffect(() => {
    setRowData(users?.data?.users);
    console.log(users?.data?.users);
  }, [users]);

  // Row Data: The data to be displayed.
  const [rowData, setRowData] = useState([]);

  // Column Definitions: Defines & controls grid columns.
  const [colDefs, setColDefs] = useState([
    {
      field: "avatar",
      headerName: "Avatar",
      maxWidth: 150,
      editable: false,
      filter: false,
      cellRenderer: (params) => <Avatar src={params.value} />,
      type: "centerAligned",
    },
    { field: "email", editable: false, headerName: "Email" },

    {
      field: "first_name",
      editable: false,
      headerName: "First Name",
    },
    {
      field: "last_name",
      headerName: "Last Name",
      editable: false,
    },
    {
      field: "id",
      headerName: "Actions",
      editable: false,
      cellRenderer: ContactCellRenderer,
    },
  ]);

  // const addScenario = () => {
  //   setColDefs((prevState) => [
  //     ...prevState,
  //     {
  //       field: "scenario2",
  //       headerName: "Scenario 2",

  //       type: "rightAligned",
  //     },
  //   ]);
  // };
  const [quickFilterText, setQuickFilterText] = useState();
  const onFilterTextBoxChanged = useCallback(
    ({ target: { value } }) => setQuickFilterText(value),
    []
  );

  return (
    <DashboardLayout>
      <MDBox
        style={{
          backgroundColor: "#d4d8e133",
          margin: "-24px -24px 0px -48px",
          padding: "0px 48px 0px 48px",
        }}
      >
        <DashboardNavbar />
      </MDBox>
      <Grow
        in={true}
        sx={{
          transformOrigin: "left top",
        }}
      >
        <MDBox padding={2}>
          <MDBox mt={3} pb={3} padding>
            <Card padding={2}>
              <MDBox lineHeight={1} padding={2}>
                <MDTypography variant="h5" fontWeight="medium">
                  My Users
                </MDTypography>
                <MDTypography variant="button" color="text">
                  Available users assigned to you
                </MDTypography>
              </MDBox>
              {/* <DataTable table={dataTableData} canSearch /> */}

              <MDBox padding={2}>
                <div className={styles.container}>
                  <div className={styles.exampleHeader}>
                    <div className={styles.tabs}>
                      {/* {Object.entries(statuses).map(([key, displayValue]) => (
                      <button
                        className={`${styles.tabButton} ${activeTab === key ? styles.active : ""}`}
                        onClick={() => handleTabClick(key)}
                        key={key}
                      >
                        {displayValue}
                      </button>
                    ))} */}
                    </div>
                    <div className={styles.inputWrapper}>
                      <svg
                        className={styles.searchIcon}
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M11.5014 7.00039C11.5014 7.59133 11.385 8.1765 11.1588 8.72246C10.9327 9.26843 10.6012 9.7645 10.1833 10.1824C9.76548 10.6002 9.2694 10.9317 8.72344 11.1578C8.17747 11.384 7.59231 11.5004 7.00136 11.5004C6.41041 11.5004 5.82525 11.384 5.27929 11.1578C4.73332 10.9317 4.23725 10.6002 3.81938 10.1824C3.40152 9.7645 3.07005 9.26843 2.8439 8.72246C2.61776 8.1765 2.50136 7.59133 2.50136 7.00039C2.50136 5.80691 2.97547 4.66232 3.81938 3.81841C4.6633 2.97449 5.80789 2.50039 7.00136 2.50039C8.19484 2.50039 9.33943 2.97449 10.1833 3.81841C11.0273 4.66232 11.5014 5.80691 11.5014 7.00039ZM10.6814 11.7404C9.47574 12.6764 7.95873 13.1177 6.43916 12.9745C4.91959 12.8314 3.51171 12.1145 2.50211 10.9698C1.49252 9.8251 0.957113 8.33868 1.0049 6.81314C1.05268 5.28759 1.68006 3.83759 2.75932 2.75834C3.83857 1.67908 5.28856 1.0517 6.81411 1.00392C8.33966 0.956136 9.82608 1.49154 10.9708 2.50114C12.1154 3.51073 12.8323 4.91862 12.9755 6.43819C13.1187 7.95775 12.6773 9.47476 11.7414 10.6804L14.5314 13.4704C14.605 13.539 14.6642 13.6218 14.7051 13.7138C14.7461 13.8058 14.7682 13.9052 14.77 14.0059C14.7717 14.1066 14.7532 14.2066 14.7155 14.3C14.6778 14.3934 14.6216 14.4782 14.5504 14.5494C14.4792 14.6206 14.3943 14.6768 14.301 14.7145C14.2076 14.7522 14.1075 14.7708 14.0068 14.769C13.9061 14.7672 13.8068 14.7452 13.7148 14.7042C13.6228 14.6632 13.54 14.6041 13.4714 14.5304L10.6814 11.7404Z"
                          fill="currentColor"
                        />
                      </svg>

                      <input
                        type="text"
                        id="filter-text-box"
                        placeholder="Search product..."
                        onInput={onFilterTextBoxChanged}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={"ag-theme-material"}
                  style={{ width: "100%", height: 1000, padding: 10 }}
                >
                  <AgGridReact
                    quickFilterText={quickFilterText}
                    autoSizeStrategy={"fit"}
                    gridOptions={{
                      defaultColDef: {
                        flex: 1,
                        editable: true,
                        resizable: true,
                        sortable: true,
                        filter: true,
                      },
                      editType: "fullRow",
                    }}
                    rowData={rowData}
                    columnDefs={colDefs}
                  />
                </div>
              </MDBox>
            </Card>
          </MDBox>
        </MDBox>
      </Grow>
      <Footer />
    </DashboardLayout>
  );
};

export default Myusers;
