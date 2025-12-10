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

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";

// Billing page components

import BaseLayout from "./components/BaseLayout";
import Transactions from "./components/Transactions";
import { Divider, Grow, Icon, Menu, MenuItem, styled, Tab, Tabs } from "@mui/material";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import { useState } from "react";

import { ToggleButton as MuiToggleButton, ToggleButtonGroup } from "@mui/material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { MonthlyTab } from "./components/Transactions/components/MonthlyTab";
import { AnnualTab } from "./components/Transactions/components/AnnualTab";

function TransactionsLayout() {
  const [filterMenu, setFilterMenu] = useState(null);
  const [csvMenu, setCsvMenu] = useState(null);

  // filter menu handlers
  const openFilterMenu = (event) => setFilterMenu(event.currentTarget);
  const closeFilterMenu = () => setFilterMenu(null);

  // csv menu handlers
  const openCsvMenu = (event) => setCsvMenu(event.currentTarget);
  const closeCsvMenu = () => setCsvMenu(null);

  const renderFiltersMenu = (
    <Menu
      anchorEl={filterMenu}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      transformOrigin={{ vertical: "top", horizontal: "left" }}
      open={Boolean(filterMenu)}
      onClose={closeFilterMenu}
      keepMounted
    >
      <MenuItem onClick={closeFilterMenu}>Flex</MenuItem>
      <MenuItem onClick={closeFilterMenu}>Annual</MenuItem>
      <MenuItem onClick={closeFilterMenu}>Pet Care</MenuItem>

      <Divider sx={{ margin: "0.5rem 0" }} />
      <MenuItem onClick={closeFilterMenu}>
        <MDTypography variant="button" color="error" fontWeight="regular">
          Remove Filter
        </MDTypography>
      </MenuItem>
    </Menu>
  );

  const renderCSVsMenu = (
    <Menu
      anchorEl={csvMenu}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={Boolean(csvMenu)}
      onClose={closeCsvMenu}
      keepMounted
    >
      <MenuItem onClick={closeCsvMenu}>All Transactions</MenuItem>
      <MenuItem onClick={closeCsvMenu}>Displayed Transactions</MenuItem>
      <MenuItem onClick={closeCsvMenu}>Displayed Year</MenuItem>
    </Menu>
  );

  const [alignment, setAlignment] = useState("Monthly");

  const handleChange = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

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
        <MDBox>
          <MDBox display="flex" justifyContent="center" mt={3} mb={8}>
            <Tabs
              variant="standard"
              value={alignment}
              onChange={handleChange}
              aria-label="secondary tabs example"
              sx={{ width: 500 }}
            >
              <Tab value="Monthly" label="Monthly" />
              <Tab value="Annual" label="Annual" />
            </Tabs>
          </MDBox>
          <MDBox mt={3} mb={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={12}>
                <MDBox display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <MDBox display="flex">
                    {/* <MDButton
                      color={"primary"}
                      variant={filterMenu ? "contained" : "outlined"}
                      onClick={openFilterMenu}
                    >
                      filters&nbsp;
                      <Icon>keyboard_arrow_down</Icon>
                    </MDButton> */}
                    {renderFiltersMenu}
                    {renderCSVsMenu}
                    {/* <MDBox ml={1}>
                      <MDButton onClick={openCsvMenu} variant="outlined" color={"primary"}>
                        <Icon>description</Icon>
                        &nbsp;export csv
                      </MDButton>
                    </MDBox> */}
                  </MDBox>
                  <MDButton color="dark" style={{ backgroundColor: "#454545" }}>
                    <Icon>add</Icon>&nbsp;Add transaction
                  </MDButton>
                  {/* <MDBox ml={1}>
                    <MDButton onClick={openCsvMenu} variant="outlined" color={"primary"}>
                      <Icon>description</Icon>
                      &nbsp;export csv
                    </MDButton>
                  </MDBox> */}
                </MDBox>
                {/* <Transactions /> */}
                {alignment === "Monthly" && <MonthlyTab />}
                {alignment === "Annual" && <AnnualTab />}
              </Grid>
            </Grid>
          </MDBox>
        </MDBox>
      </Grow>
    </DashboardLayout>
  );
}

export default TransactionsLayout;
