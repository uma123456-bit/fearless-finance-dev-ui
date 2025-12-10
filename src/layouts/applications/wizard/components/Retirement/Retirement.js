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
import MDTypography from "components/MDTypography";

// Wizard application components
import FormField from "layouts/applications/wizard/components/FormField";

// Images
import team2 from "assets/images/team-2.jpg";
import { useState, useEffect } from "react";

import RetirementTable from "./components/RetirementTable";

import PropTypes from "prop-types";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import Switch from "@mui/material/Switch";

// Setting pages components
import TableCell from "layouts/pages/account/settings/components/TableCell";

// Material Dashboard 2 PRO React Helper Function
import rgba from "assets/theme/functions/rgba";
import TableFormField from "../FormField";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
import { Divider } from "@mui/material";
import MDEditor from "components/MDEditor";
import Icon from "@mui/material/Icon";
import MDButton from "components/MDButton";

const defaultRows = [
  { label: "Your current contribution", amount: "4.0", enabled: true },
  { label: "Employer Match", amount: "3.0", enabled: true },
  ];

function Retirement({ data }) {
  const [rows, setRows] = useState(defaultRows);
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();

  const handleNoteChange = (value) => {
    updateNote("retirement", value);
  };

/// ---------------------------------------
  // ✅ Load Saved Data (sharedData → rows)
  // ---------------------------------------
  useEffect(() => {
    // Load from shared data first
    if (sharedData.retirementRows) {
      setRows(sharedData.retirementRows);
      return;
    }

    // Fallback: load from localStorage
    const saved = localStorage.getItem("retirementRows");
    if (saved) setRows(JSON.parse(saved));
  }, []);

  // ---------------------------------------
  // ✅ Auto-Save to SharedDataContext
  // ---------------------------------------
  useEffect(() => {
    setSharedData((prev) => ({
      ...prev,
      retirementRows: rows
    }));

    // Also keep localStorage as backup
    localStorage.setItem("retirementRows", JSON.stringify(rows));
  }, [rows, setSharedData]);

  const handleAddRow = () => {
    setRows([...rows, { label: "", amount: "", enabled: true }]);
  };

  const handleInputChange = (index, field, value) => {
    const updatedRows = rows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setRows(updatedRows);
  };

  const handleSwitchChange = (index) => {
    const updatedRows = rows.map((row, i) =>
      i === index ? { ...row, enabled: !row.enabled } : row
    );
    setRows(updatedRows);
  };

  
  // ------------------------------
  // ✅ CALCULATE TOTALS
  // ------------------------------
  const totalAmount = rows.reduce((sum, row) => {
    if (!row.enabled) return sum; // ignore disabled rows
    const num = Number(String(row.amount).replace(/[^0-9.-]+/g, ""));
    return sum + (isNaN(num) ? 0 : num);
  }, 0);

  const totalFormatted = totalAmount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
  return (
    <MDBox p={4}>
      <MDBox
        lineHeight={0}
        sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}
      >
        <MDBox>
          <MDTypography variant="h5">Retirement</MDTypography>
          <MDTypography variant="button" color="text">
            Let&apos;s talk retirement?
          </MDTypography>
        </MDBox>
        <MDBox pl={1}>
          <MDButton onClick={handleAddRow} color="dark" style={{ backgroundColor: "#454545" }}>
            <Icon sx={{ fontWeight: "bold" }}>add</Icon>
            &nbsp;&nbsp;New Row
          </MDButton>
        </MDBox>
      </MDBox>
      <MDBox mt={2} sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={12}>
            <MDBox mb={2}>
              <FormField
                type="number"
                label="Expected Age At Retirement"
                defaultValue={data?.[0].retirementAge}
              />
            </MDBox>

            <MDBox mt={6}>
              <MDBox sx={{ overflow: "hidden" }}>
                <MDBox lineHeight={1}>
                  <MDBox mb={1}>
                    <MDTypography variant="h5">Contribution</MDTypography>
                  </MDBox>

                </MDBox>


                <MDBox pb={3}>
                  <MDBox minWidth="auto" sx={{ overflow: "scroll" }}>
                    <Table sx={{ minWidth: "36rem" }}>
                      <MDBox component="thead">
                        <TableRow>
                          <TableCell width="70%" padding={[1.5, 3, 1.5, 0.5]}>
                            Activity
                          </TableCell>
                          <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                            +/-
                          </TableCell>
                          <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                            Amount
                          </TableCell>
                        </TableRow>
                      </MDBox>

                      <TableBody>
                        {rows.map((row, idx) => (
                          <TableRow key={idx}>
                            <TableCell padding={[1, 1, 1, 0.5]}>
                              {idx < defaultRows.length ? (
                                <MDTypography variant="button" color="text">
                                  {row.label}
                                </MDTypography>
                              ) : (
                                <FormField
                                  type="text"
                                  placeholder="Label"
                                  value={row.label}
                                  onChange={(e) => handleInputChange(idx, "label", e.target.value)}
                                />
                              )}
                            </TableCell>
                            <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                              <Switch checked={row.enabled} onChange={() => handleSwitchChange(idx)} />
                            </TableCell>
                            <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                              <FormField
                                type="text"
                                placeholder="30000"
                                value={row.amount}
                                onChange={(e) => handleInputChange(idx, "amount", e.target.value)}
                              />
                            </TableCell>



                          </TableRow>
                        ))}

                        {/* ---------------------- */}
                        {/* ✅ TOTALS ROW ADDED */}
                        {/* ---------------------- */}
                        <TableRow
                          style={{
                            background: "#ffffff",
                            fontWeight: "bold",
                            height: "48px",
                          }}
                        >
                          <TableCell>
                            <MDTypography sx={{
                              marginLeft: "16px",   // change as needed
                              fontSize: "16px",     // change as needed
                              fontWeight: "bold"    // optional
                            }}>
                              Totals
                            </MDTypography>
                          </TableCell>
                          <TableCell align="center"></TableCell>
                          <TableCell align="center">
                            <MDTypography sx={{ fontWeight: "bold", fontSize: "16px" }}>{totalFormatted}</MDTypography>
                          </TableCell>

                          <TableCell />
                          <TableCell />
                        </TableRow>
                      </TableBody>
                    </Table>
                  </MDBox>
                </MDBox>
              </MDBox>
            </MDBox>


          </Grid>
        </Grid>
      </MDBox>
      <Divider sx={{ marginY: 4 }} />
      <MDBox>
        <MDTypography variant="h6">Notes</MDTypography>
        <MDTypography variant="button" color="text">
          Add any additional notes about your retirement plans here.
        </MDTypography>
        <MDBox mt={2}>
          <MDEditor value={sharedData.notes.retirement || ""} onChange={handleNoteChange} />
        </MDBox>
      </MDBox>
    </MDBox>
  );
}

export default Retirement;

Retirement.propTypes = {
  data: PropTypes.object,
};
