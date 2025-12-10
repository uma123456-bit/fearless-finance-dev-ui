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

import { useState, useEffect } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";

// Material Dashboard 2 PRO React base styles
import breakpoints from "assets/theme/base/breakpoints";

// Material Dashboard 2 PRO React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import { useLocation } from "react-router-dom";
import { Grow } from "@mui/material";

function BaseLayout({ stickyNavbar, children, tabs }) {
  const location = useLocation();

  //local state
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0);

  // set default tab based on pathname from selected from router
  useEffect(() => {
    console.log(location);
  }, [location.pathname]);

  useEffect(() => {
    // A function that sets the orientation state of the tabs.
    function handleTabsOrientation() {
      return window.innerWidth < breakpoints.values.sm
        ? setTabsOrientation("vertical")
        : setTabsOrientation("horizontal");
    }

    /** 
     The event listener that's calling the handleTabsOrientation function when resizing the window.
    */
    window.addEventListener("resize", handleTabsOrientation);

    // Call the handleTabsOrientation function to set the state with the initial value.
    handleTabsOrientation();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, [tabsOrientation]);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  // local components
  const renderTabs = () =>
    tabs && (
      <Tabs
        // sx={{ backgroundColor: "lightgray" }}
        orientation={tabsOrientation}
        value={tabValue}
        onChange={handleSetTabValue}
      >
        {tabs.map((tab) => (
          <Tab label={tab} key={tab} sx={{ backgroundColor: tabValue === tab && "red" }} />
        ))}
      </Tabs>
    );

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <Grow
        in={true}
        sx={{
          transformOrigin: "left top",
        }}
      >
        <MDBox mt={3}>
          <Grid container justifyContent={"center"}>
            <Grid item xs={12} sm={12} lg={12}>
              <AppBar sx={{ marginBottom: 8 }} position="static">
                {renderTabs()}
              </AppBar>
            </Grid>
          </Grid>
          {children}
        </MDBox>
      </Grow>
      <Footer />
    </DashboardLayout>
  );
}

// Setting default values for the props of BaseLayout
BaseLayout.defaultProps = {
  stickyNavbar: false,
};

// Typechecking props for BaseLayout
BaseLayout.propTypes = {
  stickyNavbar: PropTypes.bool,
  children: PropTypes.node.isRequired,
  tabs: PropTypes.array,
};

export default BaseLayout;
