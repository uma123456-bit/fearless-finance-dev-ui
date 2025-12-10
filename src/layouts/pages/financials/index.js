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
import { useMemo } from "react";

// @mui material components
import Grid from "@mui/material/Grid";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";

// Material Dashboard 2 PRO React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import EventCalendar from "examples/Calendar";

// Calendar application components
import Header from "layouts/applications/calendar/components/Header";
import NextEvents from "layouts/applications/calendar/components/NextEvents";
import ProductivityChart from "layouts/applications/calendar/components/ProductivityChart";

// Data
import calendarEventsData from "layouts/applications/calendar/data/calendarEventsData";
import BaseLayout from "./components/BaseLayout";
import DataTable from "examples/Tables/DataTable";
import MDTypography from "components/MDTypography";
import { Card, Grow } from "@mui/material";

// Data
import dataTableData from "layouts/applications/data-tables/data/dataTableData";

function Financials() {
  return (
    <DashboardLayout stickyNavbar>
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
          {/* <MDBox display="flex" justifyContent="flex-end" mt={1} mb={4} mx={2}>
          <Header />
        </MDBox> */}
          <Grid container spacing={3}>
            <Grid item xs={12} xl={12} sx={{ height: "max-content" }}>
              <Card>
                <MDBox p={3} lineHeight={1}>
                  <MDTypography variant="h5" fontWeight="medium">
                    Datatable Search
                  </MDTypography>
                  <MDTypography variant="button" color="text">
                    A lightweight, extendable, dependency-free javascript HTML table plugin.
                  </MDTypography>
                </MDBox>
                <DataTable table={dataTableData} canSearch />
              </Card>
            </Grid>
            {/* <Grid item xs={12} xl={3}>
            <MDBox mb={3}>
              <NextEvents />
            </MDBox>
            <MDBox mb={3}>
              <ProductivityChart />
            </MDBox>
          </Grid> */}
          </Grid>
        </MDBox>
      </Grow>
    </DashboardLayout>
  );
}

export default Financials;
