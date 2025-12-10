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
import Icon from "@mui/material/Icon";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Material Dashboard 2 PRO React examples
import TimelineItem from "examples/Timeline/TimelineItem";

import PropTypes from "prop-types";

function AccountsTimeline({ data }) {
  console.log("AccountsTimeline data", data);
  return (
    <>
      <MDBox pt={4} px={3}>
        <MDTypography variant="h6" fontWeight="medium">
          Accounts
        </MDTypography>
      </MDBox>
      <MDBox p={2}>
        <TimelineItem color="secondary" icon="inventory_2" title="IRA" dateTime="$40000" />
        <TimelineItem color="secondary" icon="inventory_2" title="Savings" dateTime="$70000" />
        <TimelineItem color="secondary" icon="inventory_2" title="Checking" dateTime="$2000" />
        <TimelineItem color="secondary" icon="inventory_2" title="HSA" dateTime="$5000" lastItem />
        <TimelineItem color="secondary" icon="inventory_2" title="IRA" dateTime="$40000" />
        <TimelineItem color="secondary" icon="inventory_2" title="Savings" dateTime="$70000" />
        <TimelineItem color="secondary" icon="inventory_2" title="Checking" dateTime="$2000" />
        <TimelineItem color="secondary" icon="inventory_2" title="HSA" dateTime="$5000" lastItem />
        <TimelineItem color="secondary" icon="inventory_2" title="IRA" dateTime="$40000" />
        <TimelineItem color="secondary" icon="inventory_2" title="Savings" dateTime="$70000" />
        <TimelineItem color="secondary" icon="inventory_2" title="Checking" dateTime="$2000" />
        <TimelineItem color="secondary" icon="inventory_2" title="HSA" dateTime="$5000" lastItem />
      </MDBox>
    </>
  );
}

export default AccountsTimeline;

AccountsTimeline.propTypes = {
  data: PropTypes.object,
};
