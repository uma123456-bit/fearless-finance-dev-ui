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

// react-router components
import { useLocation, Link } from "react-router-dom";

// prop-types is a library for typechecking of props.
import PropTypes from "prop-types";

// @material-ui core components
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import Icon from "@mui/material/Icon";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDInput from "components/MDInput";
import MDBadge from "components/MDBadge";

// Material Dashboard 2 PRO React examples
import Breadcrumbs from "examples/Breadcrumbs";
import NotificationItem from "examples/Items/NotificationItem";

// Custom styles for DashboardNavbar
import {
  navbar,
  navbarContainer,
  navbarRow,
  navbarIconButton,
  navbarDesktopMenu,
  navbarMobileMenu,
} from "examples/Navbars/DashboardNavbar/styles";

// Material Dashboard 2 PRO React context
import {
  useMaterialUIController,
  setTransparentNavbar,
  setMiniSidenav,
  setOpenConfigurator,
  setDarkMode,
} from "context";
import MDTypography from "components/MDTypography";
import { Divider, Grow, Popper, Switch } from "@mui/material";
import MDAvatar from "components/MDAvatar";

//photos
import profilePicture from "assets/images/team-2.jpg";
import AuthContext from "authentication/AuthenticationContext";
import { setLogout } from "authentication/AuthenticationContext";
import { logout } from "authentication/helpers/login";
import { useAuth } from "context/Authentication/hooks/useData";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";

function DashboardNavbar({ absolute, light, isMini }) {
  const [navbarType, setNavbarType] = useState();
  const [openMenu, setOpenMenu] = useState(false);
  const [controller, dispatch] = useMaterialUIController();
  const [authController, authDispatch] = useAuthenticationProvider();
  const { miniSidenav, transparentNavbar, fixedNavbar, openConfigurator, darkMode } = controller;

  const route = useLocation().pathname.split("/").slice(1);

  useEffect(() => {
    // Setting the navbar type
    if (fixedNavbar) {
      setNavbarType("sticky");
    } else {
      setNavbarType("static");
    }

    // A function that sets the transparent state of the navbar.
    function handleTransparentNavbar() {
      setTransparentNavbar(dispatch, (fixedNavbar && window.scrollY === 0) || !fixedNavbar);
    }

    /** 
     The event listener that's calling the handleTransparentNavbar function when 
     scrolling the window.
    */
    window.addEventListener("scroll", handleTransparentNavbar);

    // Call the handleTransparentNavbar function to set the state with the initial value.
    handleTransparentNavbar();

    // Remove event listener on cleanup
    return () => window.removeEventListener("scroll", handleTransparentNavbar);
  }, [dispatch, fixedNavbar]);

  const handleMiniSidenav = () => setMiniSidenav(dispatch, !miniSidenav);
  const handleDarkMode = () => setDarkMode(dispatch, !darkMode);
  const handleOpenMenu = (event) => setOpenMenu(event.currentTarget);
  const handleCloseMenu = () => setOpenMenu(false);

  const handleLogout = async (e) => {
    e.preventDefault();
    const response = await logout();

    if (response) await setLogout(authDispatch);
  };

  // Render the notifications menu
  const renderMenu = () => (
    <Menu
      anchorEl={openMenu}
      anchorReference={null}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
      open={Boolean(openMenu)}
      onClose={handleCloseMenu}
      sx={{ mt: 2 }}
    >
      <Link to="/pages/account/settings">
        <NotificationItem icon={<Icon>settings</Icon>} title="Settings" />
      </Link>
      <Link to="/pages/profile/billing">
        <NotificationItem icon={<Icon>account_balance</Icon>} title="Billing" />
      </Link>
      <Divider />
      <NotificationItem onClick={handleLogout} icon={<Icon>logout</Icon>} title="Logout" />
    </Menu>
  );

  const [arrowRef, setArrowRef] = useState(null);

  // Styles for the navbar icons
  const iconsStyle = ({ palette: { dark, white, text }, functions: { rgba } }) => ({
    color: () => {
      let colorValue = light || darkMode ? white.main : dark.main;

      if (transparentNavbar && !light) {
        colorValue = darkMode ? rgba(text.main, 0.6) : text.main;
      }

      return colorValue;
    },
  });

  return (
    <AppBar
      position={absolute ? "absolute" : navbarType}
      color="inherit"
      sx={(theme) => ({
        ...navbar(theme, { transparentNavbar, absolute, light, darkMode }),
      })}
    >
      <Toolbar sx={(theme) => ({ ...navbarContainer(theme) })}>
        <MDBox
          color="inherit"
          mb={{ xs: 1, md: 0 }}
          ml={-2}
          sx={(theme) => ({ ...navbarRow(theme, { isMini }) })}
        >
          <IconButton sx={navbarDesktopMenu} onClick={handleMiniSidenav} size="small" disableRipple>
            <Icon fontSize="medium" sx={{ ...iconsStyle, marginRight: 1, marginTop: 0.5 }}>
              {miniSidenav ? "menu_open" : "menu"}
            </Icon>
          </IconButton>
          <MDTypography
            variant="button"
            color="text"
            textTransform="uppercase"
            sx={{ fontSize: 20 }}
          >
            {route}
          </MDTypography>
        </MDBox>

        <MDBox sx={(theme) => navbarRow(theme, { isMini })}>
          <MDBox color={light ? "white" : "inherit"}>
            <IconButton
              size="small"
              disableRipple
              color="inherit"
              sx={navbarMobileMenu}
              onClick={handleMiniSidenav}
            >
              <Icon sx={iconsStyle} fontSize="medium">
                {miniSidenav ? "menu_open" : "menu"}
              </Icon>
            </IconButton>
            <MDBox display="flex" flexDirection="row">
              {/* <MDBox
                display="flex"
                justifyContent={{ md: "flex-end" }}
                alignItems="center"
                lineHeight={1}
              >
                <IconButton size="small" disableRipple color="inherit" onClick={handleDarkMode}>
                  <Icon sx={iconsStyle} fontSize="medium">
                    dark_mode
                  </Icon>
                </IconButton>
                <MDTypography variant="button" color="text">
                  Dark Mode
                </MDTypography>
                <MDBox ml={1}>
                  <Switch checked={darkMode} onChange={handleDarkMode} />
                </MDBox>
              </MDBox> */}
              <IconButton
                size="large"
                color="inherit"
                sx={navbarIconButton}
                aria-controls="profile-menu"
                aria-haspopup="true"
                variant="contained"
                onClick={handleOpenMenu}
              >
                <MDAvatar src={profilePicture} alt="Seun Sanusi" size="sm" />
                <MDTypography variant="button" color="text" p={1}>
                  {authController.user.username ?? "Username"}
                </MDTypography>
              </IconButton>
            </MDBox>

            {/* {dropdownMenu} */}
            {renderMenu()}
          </MDBox>
        </MDBox>
      </Toolbar>
    </AppBar>
  );
}

// Setting default values for the props of DashboardNavbar
DashboardNavbar.defaultProps = {
  absolute: false,
  light: false,
  isMini: false,
};

// Typechecking props for the DashboardNavbar
DashboardNavbar.propTypes = {
  absolute: PropTypes.bool,
  light: PropTypes.bool,
  isMini: PropTypes.bool,
};

export default DashboardNavbar;
