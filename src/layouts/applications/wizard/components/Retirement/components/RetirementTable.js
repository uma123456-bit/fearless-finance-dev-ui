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
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import Switch from "@mui/material/Switch";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Setting pages components
import TableCell from "layouts/pages/account/settings/components/TableCell";

import colors from "assets/theme/base/colors";
import borders from "assets/theme/base/borders";
import boxShadows from "assets/theme/base/boxShadows";

// Material Dashboard 2 PRO React Helper Function
import rgba from "assets/theme/functions/rgba";
import FormField from "../../FormField";

const { black, white } = colors;
const { borderWidth, borderRadius } = borders;
const { md, xs } = boxShadows;

function RetirementTable() {
  return (
    // <Card
    //   id="notifications"
    //   sx={{
    //     border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
    //     borderRadius: borderRadius.xl,
    //     boxShadow: xs,
    //   }}
    // >
    <MDBox sx={{ overflow: "hidden" }}>
      <MDBox lineHeight={1}>
        <MDBox mb={1}>
          <MDTypography variant="h5">Contribution</MDTypography>
        </MDBox>
        {/* <MDTypography variant="button" color="text">
          Choose how you receive notifications. These notification settings apply to the things
          you’re watching.
        </MDTypography> */}
      </MDBox>
      <MDBox pb={3}>
        <MDBox minWidth="auto" sx={{ overflow: "scroll" }}>
          <Table sx={{ minWidth: "36rem" }}>
            <MDBox component="thead">
              <TableRow>
                <TableCell width="100%" padding={[1.5, 3, 1.5, 0.5]}>
                  Activity
                </TableCell>
                <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                  %/$
                </TableCell>
                <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                  Amount
                </TableCell>
              </TableRow>
            </MDBox>
            <TableBody>
              <TableRow>
                <TableCell padding={[1, 1, 1, 0.5]}>
                  <MDBox lineHeight={1.4}>
                    <MDTypography display="block" variant="button" fontWeight="regular">
                      Your current contribution
                    </MDTypography>
                    {/* <MDTypography variant="caption" color="text" fontWeight="regular">
                      Add your contribution
                    </MDTypography> */}
                  </MDBox>
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                  <Switch defaultChecked />
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                  <FormField type="text" />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell padding={[1, 1, 1, 0.5]}>
                  <MDBox lineHeight={1.4}>
                    <MDTypography display="block" variant="button" fontWeight="regular">
                      Spouse&apos;s retirement contribution
                    </MDTypography>
                    {/* <MDTypography variant="caption" color="text" fontWeight="regular">
                      Notify when another user comments your item.
                    </MDTypography> */}
                  </MDBox>
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                  <Switch defaultChecked />
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                  <FormField type="text" />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell padding={[1, 1, 1, 0.5]}>
                  <MDBox lineHeight={1.4}>
                    <MDTypography display="block" variant="button" fontWeight="regular">
                      Employer Match
                    </MDTypography>
                    {/* <MDTypography variant="caption" color="text" fontWeight="regular">
                      Spouse&apos;s employer match
                    </MDTypography> */}
                  </MDBox>
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                  <Switch />
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                  <FormField type="text" />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell padding={[1, 1, 1, 0.5]} noBorder></TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]} noBorder></TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]} noBorder>
                  <MDBox mt={3}>
                    <MDTypography variant="button" color="text" fontSize={18}>
                      Total - $20000
                    </MDTypography>
                  </MDBox>
                </TableCell>
                <TableCell align="center" padding={[1, 1, 1, 0.5]} noBorder></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </MDBox>
      </MDBox>
    </MDBox>
    // </Card>
  );
}

export default RetirementTable;
