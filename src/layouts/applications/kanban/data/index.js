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

// uuid is a library for generating unique id
import { v4 as uuidv4 } from "uuid";

// Kanban application components
import Card from "layouts/applications/kanban/components/Card";

// Images
import officeDark from "assets/images/office-dark.jpg";
import meeting from "assets/images/meeting.jpg";
import homeDecore from "assets/images/home-decor-1.jpg";
import team1 from "assets/images/team-1.jpg";
import team2 from "assets/images/team-2.jpg";
import team3 from "assets/images/team-3.jpg";
import team4 from "assets/images/team-4.jpg";
import team5 from "assets/images/team-5.jpg";
import MDTypography from "components/MDTypography";
import MDBox from "components/MDBox";
import { Autocomplete, Grid } from "@mui/material";
import FormField from "layouts/ecommerce/products/new-product/components/FormField";
import selectData from "layouts/pages/account/settings/components/BasicInfo/data/selectData";
import MDEditor from "components/MDEditor";

const boards = {
  columns: [
    {
      id: uuidv4(),
      title: "Scenario 1",
      cards: [
        {
          id: uuidv4(),
          template: (
            <>
              {/* <MDTypography variant="h5">Product Information</MDTypography> */}
              <MDBox mt={3}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={12}>
                    <Autocomplete
                      multiple
                      defaultValue={["1991"]}
                      options={selectData.years}
                      renderInput={(params) => (
                        <FormField
                          {...params}
                          type="text"
                          label="Birth Year"
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Income (Pre-tax)" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    {/* <FormField type="text" label="Payment Frequency" /> */}
                    <Autocomplete
                      multiple
                      defaultValue={["bi-weekly"]}
                      options={selectData.skills}
                      renderInput={(params) => (
                        <FormField {...params} InputLabelProps={{ shrink: true }} />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Net Pay Per Period" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Age of Retirement" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Employer Match" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Children?" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <MDBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <MDTypography
                        component="label"
                        variant="button"
                        fontWeight="regular"
                        color="text"
                      >
                        Description&nbsp;&nbsp;
                        <MDTypography variant="caption" color="text">
                          (optional)
                        </MDTypography>
                      </MDTypography>
                    </MDBox>
                    <MDEditor />
                  </Grid>
                </Grid>
              </MDBox>
            </>
          ),
        },
      ],
    },
    {
      id: uuidv4(),
      title: "Scenario 2",
      cards: [
        {
          id: uuidv4(),
          template: (
            <>
              {/* <MDTypography variant="h5">Product Information</MDTypography> */}
              <MDBox mt={3}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Birth Year" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Income (Pre-tax)" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Payment Frequency" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Net Pay Per Period" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Age of Retirement" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Employer Match" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Children?" />
                  </Grid>
                </Grid>
              </MDBox>
            </>
          ),
        },
      ],
    },
    {
      id: uuidv4(),
      title: "Scenario 3",
      cards: [
        {
          id: uuidv4(),
          template: (
            <>
              {/* <MDTypography variant="h5">Product Information</MDTypography> */}
              <MDBox mt={3}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Birth Year" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Income (Pre-tax)" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Payment Frequency" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Net Pay Per Period" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Age of Retirement" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Employer Match" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Employer Match" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Children?" />
                  </Grid>
                </Grid>
              </MDBox>
            </>
          ),
        },
      ],
    },
    {
      id: uuidv4(),
      title: "Scenario 4",
      cards: [
        {
          id: uuidv4(),
          template: (
            <>
              {/* <MDTypography variant="h5">Product Information</MDTypography> */}
              <MDBox mt={3}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Birth Year" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Income (Pre-tax)" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Payment Frequency" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Net Pay Per Period" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Age of Retirement" />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Employer Match" />
                  </Grid>

                  <Grid item xs={12} sm={12}>
                    <FormField type="text" label="Children?" />
                  </Grid>
                </Grid>
              </MDBox>
            </>
          ),
        },
      ],
    },
  ],
};

export default boards;
