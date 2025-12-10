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

// porp-types is a library for typechecking of props
import PropTypes from "prop-types";

// react-chartjs-2 components
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDProgress from "components/MDProgress";

// ProgressLineChart configurations
import configs from "examples/Charts/LineCharts/ProgressLineChart/config";
import Transactions from "layouts/pages/home/components/Transactions";
import { Divider } from "@mui/material";
import MDButton from "components/MDButton";
import { useNavigate } from "react-router-dom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function CategoryChart({ color, icon, title, count, progress, total, transactions }) {
  const navigate = useNavigate();
  return (
    <Card>
      <MDBox display="flex" alignItems="center" pt={2} px={2}>
        {/* <MDBox
          width="3rem"
          height="3rem"
          display="grid"
          justifyContent="center"
          alignItems="center"
          borderRadius="md"
          shadow="md"
          color="white"
          bgColor={color}
          variant="gradient"
        >
          <Icon fontSize="default">{icon}</Icon>
        </MDBox> */}
        <MDBox ml={2} lineHeight={1} height="70px">
          <MDTypography variant="h6" fontWeight="regular" textTransform="capitalize" color="text">
            {title}
          </MDTypography>
          <MDBox display="flex" alignItems="flex-start">
            <MDTypography variant="h5" fontWeight="bold">
              $ {count}{" "}
            </MDTypography>
            <MDTypography variant="body2" fontWeight="regular" color="text">
              {" "}
              / {total}
            </MDTypography>
          </MDBox>
        </MDBox>
      </MDBox>
      <MDBox pt={2} px={2} width="100%">
        <MDTypography display="block" variant="caption" fontWeight="medium" color="text">
          {progress}%
        </MDTypography>
        <MDBox mt={0.25}>
          <MDProgress
            sx={{ height: 10, overflowX: "hidden" }}
            variant="gradient"
            color={color}
            value={progress}
          />
        </MDBox>
      </MDBox>
      <Divider
        sx={(theme) => ({
          marginTop: theme.spacing(4),
          marginBottom: theme.spacing(0),
        })}
      />
      <Transactions color={color} transactions={transactions} />
      <MDBox px={2} pb={2} display="flex" justifyContent="center">
        <MDButton
          variant="button"
          color="text"
          sx={{ width: "100%" }}
          onClick={() => {
            navigate("/transactions");
          }}
        >
          view all
        </MDButton>
      </MDBox>
    </Card>
  );
}

// Setting default values for the props of ProgressLineChart
CategoryChart.defaultProps = {
  color: "info",
  count: 0,
  total: 1,
};

// Typechecking props for the ProgressLineChart
CategoryChart.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  count: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  total: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  progress: PropTypes.number.isRequired,
  transactions: PropTypes.arrayOf(PropTypes.any),
};

export default CategoryChart;
