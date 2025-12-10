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
import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDAvatar from "components/MDAvatar";
import MDButton from "components/MDButton";

// Wizard application components
import FormField from "layouts/applications/wizard/components/FormField";

// Images
import team2 from "assets/images/team-2.jpg";
import { Switch } from "@mui/material";
import { useState } from "react";
import { useFormContext } from "react-hook-form";

function About(props) {
  const { register } = useFormContext();

  const { data } = props;

  return (
    <MDBox>
      <MDBox width="82%" textAlign="center" mx="auto" my={4}>
        <MDBox mb={1}>
          <MDTypography variant="h5" fontWeight="regular">
            Let&apos;s start with the basic information
          </MDTypography>
        </MDBox>
        <MDTypography variant="body2" color="text">
          Let us know more about yourself. Start by filling out the designated form below to begin.
        </MDTypography>
      </MDBox>
      <MDBox mt={2}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4} container justifyContent="center">
            <MDBox position="relative" height="max-content" mx="auto">
              <MDAvatar
                src={team2}
                alt="profile picture"
                size="xxl"
                variant="rounded"
                {...register("avatar")}
              />
              <MDBox alt="spotify logo" position="absolute" right={0} bottom={0} mr={-1} mb={-1}>
                <Tooltip title="Edit" placement="top">
                  <MDButton variant="gradient" color="info" size="small" iconOnly>
                    <Icon>edit</Icon>
                  </MDButton>
                </Tooltip>
              </MDBox>
            </MDBox>
          </Grid>
          <Grid item xs={12} sm={8}>
            <MDBox mb={2}>
              <FormField
                type="text"
                label="First Name"
                {...register("first_name")}
                defaultValue={data?.firstName}
              />
            </MDBox>
            <MDBox mb={2}>
              <FormField
                type="text"
                label="Last Name"
                {...register("last_name")}
                defaultValue={data?.lastName}
              />
            </MDBox>
            <MDBox mb={2}>
              <FormField
                type="number"
                label="Birth Year"
                {...register("birth_year")}
                defaultValue={data?.birthYear}
              />
            </MDBox>

            {/* <MDBox display="flex" alignItems="center" mb={0.5} ml={-1.5}>
              <MDBox mt={0.5}>
                <Switch checked={hasHome} onChange={() => setHasHome(!hasHome)} />
              </MDBox>
              <MDBox width="80%" ml={0.5}>
                <MDTypography variant="button" fontWeight="regular" color="text">
                  Are you a homeowner?
                </MDTypography>
              </MDBox>
            </MDBox> */}

            {/* <MDBox display="flex" alignItems="center" mb={0.5} ml={-1.5}>
              <MDBox mt={0.5}>
                <Switch checked={hasSpouse} onChange={() => setHasSpouse(!hasSpouse)} />
              </MDBox>
              <MDBox width="80%" ml={0.5}>
                <MDTypography variant="button" fontWeight="regular" color="text">
                  Do you have a spouse?
                </MDTypography>
              </MDBox>
            </MDBox> */}
            {/* {hasSpouse && (
              <MDBox mb={2}>
                <FormField type="number" label="Spouse Birth Year" />
              </MDBox>
            )} */}

            {/* <MDBox display="flex" alignItems="center" mb={0.5} ml={-1.5}>
              <MDBox mt={0.5}>
                <Switch checked={hasChildren} onChange={() => setHasChildren(!hasChildren)} />
              </MDBox>
              <MDBox width="80%" ml={0.5}>
                <MDTypography variant="button" fontWeight="regular" color="text">
                  Do you have any minor children or children living at home?
                </MDTypography>
              </MDBox>
            </MDBox> */}

            {/* {hasChildren && (
              <MDBox mb={2}>
                <FormField type="number" label="Child Birth Year" />
              </MDBox>
            )} */}
          </Grid>
        </Grid>
      </MDBox>
    </MDBox>
  );
}

export default About;

About.propTypes = {
  data: PropTypes.object,
};
