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
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";
import { Switch, Divider } from "@mui/material";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDAvatar from "components/MDAvatar";
import MDButton from "components/MDButton";

// Wizard application components
import FormField from "layouts/applications/wizard/components/FormField";

// Images
import team2 from "assets/images/team-2.jpg";
import { useState } from "react";
import RetirementTable from "./components/CashUseTable";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import MDEditor from "components/MDEditor";

function CashUse() {
  const [hasChildren, setHasChildren] = useState(false);
  const [hasSpouse, setHasSpouse] = useState(false);
  const [hasHome, setHasHome] = useState(false);
  const { sharedData, updateNote } = useSharedDataContext();

  const handleNoteChange = (value) => {
    updateNote("cashUse", value);
  };

  return (
    <MDBox p={4}>
      <MDBox lineHeight={0}>
        {/* 
        <MDBox pl={1}>
          <MDButton color="dark" style={{ backgroundColor: "#454545" }}>
            <Icon sx={{ fontWeight: "bold" }}>add</Icon>
            &nbsp;&nbsp;Income
          </MDButton>
        </MDBox> */}
      </MDBox>
      <MDBox mt={2} sx={{ display: "flex", flexDirection: "column" }}>
        <RetirementTable />

        {/* <MDBox mb={2}>
              <FormField type="number" label="Current Retirement Contribution" />
            </MDBox>
            <MDBox mb={2}>
              <FormField type="number" label="Current Retirement Contribution Partner" />
            </MDBox>
            <MDBox mb={2}>
              <FormField type="number" label="Employer Match" />
            </MDBox>
            <MDBox mb={2}>
              <FormField type="number" label="Employer Match Partner" />
            </MDBox> */}

        {/* <MDBox mb={2} mt={6}>
              <MDTypography>Total Contribution</MDTypography>
            </MDBox> */}

        {/* <MDBox mb={2} alignItems="flex-end">
              <FormField type="number" label="Future Value Gains Estimate" />
            </MDBox> */}
        {/* 
            <MDBox display="flex" alignItems="center" mb={0.5} ml={-1.5}>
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
            </MDBox>
            {hasSpouse && (
              <MDBox mb={2}>
                <FormField type="number" label="Spouse Birth Year" />
              </MDBox>
            )}

            <MDBox display="flex" alignItems="center" mb={0.5} ml={-1.5}>
              <MDBox mt={0.5}>
                <Switch checked={hasChildren} onChange={() => setHasChildren(!hasChildren)} />
              </MDBox>
              <MDBox width="80%" ml={0.5}>
                <MDTypography variant="button" fontWeight="regular" color="text">
                  Do you have any minor children or children living at home?
                </MDTypography>
              </MDBox>
            </MDBox>

            {hasChildren && (
              <MDBox mb={2}>
                <FormField type="number" label="Child Birth Year" />
              </MDBox>
            )} */}
      </MDBox>
      <Divider sx={{ marginY: 4 }} />
      <MDBox>
        <MDTypography variant="h6">Notes</MDTypography>
        <MDTypography variant="button" color="text">
          Add any additional notes about your cash use here.
        </MDTypography>
        <MDBox mt={2}>
          <MDEditor value={sharedData.notes.cashUse || ""} onChange={handleNoteChange} />
        </MDBox>
      </MDBox>
    </MDBox>
  );
}

export default CashUse;
