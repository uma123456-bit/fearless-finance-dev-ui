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
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

// Images
import masterCardLogo from "assets/images/logos/mastercard.png";
import visaLogo from "assets/images/logos/visa.png";

// Material Dashboard 2 PRO React context
import { useMaterialUIController } from "context";

//third party
import { usePlaidLink } from "react-plaid-link";
import { useState } from "react";
import PlaidLinkComponent from "./helpers/plaidLink_oauth_redirect";

function PaymentMethod() {
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;
  const [accounts, setAccounts] = useState([]);

  return (
    <Card id="delete-account">
      <MDBox pt={2} px={2} display="flex" justifyContent="space-between" alignItems="center">
        <MDTypography variant="h6" fontWeight="medium">
          Financial Accounts
        </MDTypography>
        <MDButton variant="gradient" color="dark" onClick={() => open()}>
          {/* <MDTypography variant="p">Disabled Financial Accounts</MDTypography> */}
          <Icon sx={{ fontWeight: "bold" }}>add</Icon>
          <PlaidLinkComponent />
        </MDButton>
      </MDBox>
      <MDBox p={2}>
        <Grid container spacing={3}>
          {accounts.map((account, index) => (
            <Grid item xs={12} md={6} key={index}>
              <MDBox
                borderRadius="lg"
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                p={3}
                sx={{
                  border: ({ borders: { borderWidth, borderColor } }) =>
                    `${borderWidth[1]} solid ${borderColor}`,
                }}
              >
                <MDTypography variant="h6" fontWeight="medium">
                  {account.name}
                </MDTypography>
                <MDTypography variant="h6" fontWeight="medium">
                  {account.mask}
                </MDTypography>
                <MDBox ml="auto" lineHeight={0} color={darkMode ? "white" : "dark"}>
                  <Tooltip title="Edit Account" placement="top">
                    <Icon sx={{ cursor: "pointer" }} fontSize="small">
                      edit
                    </Icon>
                  </Tooltip>
                </MDBox>
              </MDBox>
            </Grid>
          ))}
        </Grid>
      </MDBox>
    </Card>
  );
}

export default PaymentMethod;
