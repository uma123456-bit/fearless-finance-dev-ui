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

// Material Dashboard 2 PRO React components
import MasterCard from "examples/Cards/MasterCard";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";

// Billing page components
import BaseLayout from "layouts/pages/account/components/BaseLayout";
import PaymentMethod from "layouts/pages/account/billing/components/PaymentMethod";
import Invoices from "layouts/pages/account/billing/components/Invoices";
import BillingInformation from "layouts/pages/account/billing/components/BillingInformation";
import Transactions from "layouts/pages/account/billing/components/Transactions";
import BookingCard from "examples/Cards/BookingCard";
import { Grow } from "@mui/material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";

function Billing() {
  const [authController, authDispatch] = useAuthenticationProvider();
  const { user } = authController;
  const { first_name, last_name, email } = user;
  const fullName = first_name + " " + last_name;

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
          transformOrigin: "bottom top",
        }}
      >
        <MDBox mt={10}>
          <MDBox mb={10}>
            <Grid container spacing={3} justifyContent={"center"}>
              <Grid item xs={12} lg={8}>
                <Grid container spacing={3} justifyContent={"center"}>
                  <Grid item xs={12} xl={6}>
                    <MasterCard number={4562112245947852} holder={email} expires="11/22" />
                  </Grid>

                  {/* <Grid item xs={12}>
                    <PaymentMethod />
                  </Grid> */}
                </Grid>
              </Grid>
            </Grid>
          </MDBox>
          <MDBox mb={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={12}>
                <BillingInformation />
              </Grid>
            </Grid>
          </MDBox>
        </MDBox>
      </Grow>
    </DashboardLayout>
  );
}

export default Billing;
