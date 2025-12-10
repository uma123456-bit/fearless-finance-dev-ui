import { useContext, useEffect, useMemo, useState } from "react";
import Grid from "@mui/material/Grid";
import Tooltip from "@mui/material/Tooltip";
import Icon from "@mui/material/Icon";
import {
  Grow,
  Tab,
  Tabs,
  ToggleButton as MuiToggleButton,
  ToggleButtonGroup,
  TextField,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import CategoryChart from "./components/Cards/CategoryCard";
import FavoriteCategoryCard from "./components/Cards/FavoriteCategoryCard";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import { useMaterialUIController, setOpenConfigurator } from "context";
import { useUser } from "authentication/hooks/useGetUserSummary";
import AuthContext from "authentication/AuthenticationContext";
import Configurator2 from "components/Configurator";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import MDDatePicker from "components/MDDatePicker";
import { MonthlyTab } from "./components/MonthlyTab/MonthlyTab";
import { AnnualTab } from "./components/AnnualTab/AnnualTab";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useGetExpenseCategories } from "authentication/hooks/useGetExpenseCategories";

function Home() {
  const [alignment, setAlignment] = useState("Monthly");
  const [controller, dispatch] = useMaterialUIController();
  const handleConfiguratorOpen = () => setOpenConfigurator(dispatch, true);

  const handleChange = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  const categories = useGetExpenseCategories();
  console.log({ categories: categories?.data?.expense_categories });

  const configsButton = (
    <MDBox
      display="flex"
      justifyContent="center"
      alignItems="center"
      width="3.25rem"
      height="3.25rem"
      bgColor="white"
      shadow="sm"
      borderRadius="50%"
      position="fixed"
      right="2rem"
      bottom="2rem"
      zIndex={99}
      color="dark"
      sx={{ cursor: "pointer" }}
      onClick={handleConfiguratorOpen}
    >
      <Icon fontSize="small" color="inherit">
        settings
      </Icon>
    </MDBox>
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
        <MDBox display="flex" flexDirection="column" justifyContent="space-between">
          <MDBox display="flex" justifyContent="center" mt={4}>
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

          {/* {MonthlyTab or AnnualTab} */}
          {alignment === "Monthly" ? <MonthlyTab /> : <AnnualTab />}
          {/* {Footer} */}
          <MDBox display="flex" flexDirection="column" minHeight="100vh">
            <MDBox flexGrow={1}>
              <Footer />
            </MDBox>
          </MDBox>
        </MDBox>
      </Grow>
      <Configurator2 tab={alignment} />
      {configsButton}
    </DashboardLayout>
  );
}

export default Home;

Home.propTypes = {
  tabs: PropTypes.string,
};
