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
import Card from "@mui/material/Card";
// import Divider from "@mui/material/Divider";
import Icon from "@mui/material/Icon";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import Transaction from "../Transaction";
import MDButton from "components/MDButton";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

function Transactions({ color, transactions }) {
  return (
    <MDBox pt={3} pb={2} px={2}>
      <MDBox px={2} pb={2} display="flex" justifyContent="space-between">
        <MDTypography variant="caption" color="text" fontWeight="bold" textTransform="uppercase">
          Recent Transactions
        </MDTypography>
      </MDBox>

      <MDBox
        height="200px"
        component="ul"
        display="flex"
        flexDirection="column"
        p={0}
        m={0}
        sx={{ listStyle: "none", overflowY: "hidden" }}
      >
        {transactions.map((transaction, index) => {
          if (index <= 3)
            return (
              <Transaction
                key={transaction.id}
                color={color}
                icon="money"
                name={transaction.name}
                description={transaction.description}
                value={transaction.amount}
              />
            );
        })}
      </MDBox>
    </MDBox>
  );
}

export default Transactions;

Transactions.propTypes = {
  color: PropTypes.string.isRequired,
  transactions: PropTypes.arrayOf(PropTypes.object).isRequired,
};
