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

import { useState, useEffect, useContext } from "react";

// react-github-btn
import GitHubButton from "react-github-btn";

// @mui material components
import Divider from "@mui/material/Divider";
import Switch from "@mui/material/Switch";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Icon from "@mui/material/Icon";

// @mui icons
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

// Custom styles for the Configurator
import ConfiguratorRoot from "examples/Configurator/ConfiguratorRoot";

// Material Dashboard 2 PRO React context
import {
  useMaterialUIController,
  setOpenConfigurator,
  setTransparentSidenav,
  setWhiteSidenav,
  setMiniSidenav,
  setFixedNavbar,
  setSidenavColor,
  setDarkMode,
} from "context";
import AuthContext from "authentication/AuthenticationContext";
import { useUser } from "authentication/hooks/useGetUserSummary";
import PropTypes from "prop-types";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";

function Configurator({ tab }) {
  const [controller, dispatch] = useMaterialUIController();
  const { openConfigurator, miniSidenav, fixedNavbar, darkMode } = controller;
  const [disabled, setDisabled] = useState(false);
  const [authController, authDispatch] = useAuthenticationProvider();
  const { expense_categories, annual_categories } = authController.userSummary || {};

  const categories = tab === "Monthly" ? expense_categories : annual_categories;

  // Use the useEffect hook to change the button state for the sidenav type based on window size.
  useEffect(() => {
    // A function that sets the disabled state of the buttons for the sidenav type.
    function handleDisabled() {
      return window.innerWidth > 1200 ? setDisabled(false) : setDisabled(true);
    }

    // The event listener that's calling the handleDisabled function when resizing the window.
    window.addEventListener("resize", handleDisabled);

    // Call the handleDisabled function to set the state with the initial value.
    handleDisabled();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleDisabled);
  }, []);

  const handleCloseConfigurator = () => setOpenConfigurator(dispatch, false);

  return (
    <ConfiguratorRoot variant="permanent" ownerState={{ openConfigurator }}>
      <MDBox pt={4} pb={0.5} px={3} height="100%">
        <MDBox display="flex" justifyContent="space-between" alignItems="baseline">
          <MDBox>
            <MDTypography variant="h5">{tab} Categories</MDTypography>
            <MDTypography variant="body2" color="text">
              Select Your Favorite Categories!
            </MDTypography>
          </MDBox>

          <Icon
            sx={({ typography: { size }, palette: { dark, white } }) => ({
              fontSize: `${size.lg} !important`,
              color: darkMode ? white.main : dark.main,
              stroke: "currentColor",
              strokeWidth: "2px",
              cursor: "pointer",
              transform: "translateY(5px)",
            })}
            onClick={handleCloseConfigurator}
          >
            close
          </Icon>
        </MDBox>

        <Divider />

        <MDBox pt={0.5} pb={3} px={3} alignSelf="flex-end" justifyContent="center">
          {categories?.map((category, index) => (
            <>
              <MDBox
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mt={3}
                lineHeight={1}
              >
                <MDTypography variant="h6">{category.short_name}</MDTypography>

                <Switch checked={fixedNavbar} />
              </MDBox>
              <Divider />
            </>
          ))}
        </MDBox>

        <MDBox mt={3} mb={2} alignItems="center" justifyContent="center">
          <MDBox mb={2}>
            <MDButton onClick={handleCloseConfigurator} rel="noreferrer" color="dark" fullWidth>
              apply
            </MDButton>
          </MDBox>
          <MDBox mb={2}>
            <MDButton
              onClick={handleCloseConfigurator}
              rel="noreferrer"
              color="dark"
              variant="gradient"
              fullWidth
            >
              cancel
            </MDButton>
          </MDBox>
        </MDBox>
      </MDBox>
    </ConfiguratorRoot>
  );
}

export default Configurator;

Configurator.propTypes = { tab: PropTypes.string.isRequired };
