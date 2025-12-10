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

import React from "react";
// @mui material components
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary, { accordionSummaryClasses } from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import EditIcon from "@mui/icons-material/Edit";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Setting pages components
import TableCell from "layouts/pages/account/settings/components/TableCell";
import FormField from "../FormField";
import MDButton from "components/MDButton";
import { AppBar, Autocomplete, Divider, Grid, Icon, Tab, Tabs } from "@mui/material";
import { AgGridReact } from "ag-grid-react";
import { useMemo, useState } from "react";

import colors from "assets/theme/base/colors";
import borders from "assets/theme/base/borders";
import boxShadows from "assets/theme/base/boxShadows";

// Material Dashboard 2 PRO React Helper Function
import rgba from "assets/theme/functions/rgba";
import MDInput from "components/MDInput";
import AccountsTimeline from "./components/AccountsTimeline";
import { useAGGridData } from "hooks/useAGGridMonthlyData";
import { useAGGridAnnualData } from "hooks/useAGGridAnnualData";
import MDEditor from "components/MDEditor";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";
// import CustomPinnedRowRenderer from "./components/CustomCellRender";

const { grey, white, black } = colors;
const { borderRadius, borderWidth, borderColor } = borders;
const { tabsBoxShadow, xl, md, colored, xs } = boxShadows;

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&::before": {
    display: "none",
  },
  borderRadius: "0.5rem",
  borderRadius: borderRadius.xl,
  minHeight: "unset",
  boxShadow: xs,
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor: "rgba(0, 0, 0, .01)",
  borderRadius: "0.5rem",
  flexDirection: "row-reverse",
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]: {
    transform: "rotate(90deg)",
  },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1),
  },
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(255, 255, 255, .05)",
  }),
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

function Summary() {
  const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  const [expanded, setExpanded] = React.useState("panel1");

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0);
  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const { rowData: monthlyRowData, colDefs: monthlyColDefs } = useAGGridData();
  const { rowData: annnualRowData, colDefs: annualColDefs } = useAGGridAnnualData();

  function currencyFormatter(currency, sign) {
    console.log({ currency });
    var sansDec = currency.toFixed(0);
    var formatted = sansDec.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return sign + `${formatted}`;
  }

  const pinnedBottomRowData = useMemo(() => {
    return [
      {
        amount: `Total - ${currencyFormatter(parseInt(20000), "$")}`,
      },
    ];
  }, []);

  const pinnedBottomRowData2 = useMemo(() => {
    return [
      {
        amount: `Total - ${currencyFormatter(parseInt(33560), "$")}`,
      },
    ];
  }, []);

  // const onGridReady = useCallback((params) => {
  //   fetch("https://www.ag-grid.com/example-assets/olympic-winners.json")
  //     .then((resp) => resp.json())
  //     .then((data) => setRowData(data));
  // }, []);

  const [editModes, setEditModes] = useState({});

  const toggleEditMode = (panel) => {
    setEditModes((prev) => ({ ...prev, [panel]: !prev[panel] }));
  };

  const handleNoteChange = (step, value) => {
    updateNote(step, value);
  };

  return (
    <MDBox>
      <AppBar position="static">
        <Tabs
          sx={{
            maxWidth: "unset !important",
            minWidth: "unset !important",
            minHeight: "unset !important",
            width: "100%",
            alignSelf: "center",
          }}
          slotProps={{ indicator: { height: 5 } }}
          orientation={tabsOrientation}
          value={tabValue}
          onChange={handleSetTabValue}
        >
          <Tab
            label="Overview"
            icon={
              <Icon fontSize="small" sx={{ mt: -0.25 }}>
                home
              </Icon>
            }
          />
          <Tab
            label="Preview (coming soon)"
            disabled
            icon={
              <Icon fontSize="small" sx={{ mt: -0.25 }}>
                document_scanner
              </Icon>
            }
          />
        </Tabs>
      </AppBar>
      <MDBox width="82%" textAlign="center" mx="auto" my={4}>
        <MDBox mb={1}>
          <MDTypography variant="h5" fontWeight="regular" color="success">
            CHECKUP DATA COMPLETE
          </MDTypography>
        </MDBox>
        <MDBox mt={3}>
          <MDTypography variant="body2" color="text">
            Thank you for inputting your data.
          </MDTypography>
        </MDBox>
        <MDBox mt={3}>
          <MDTypography variant="h6" color="text">
            Here are your tables based on the estimates you provided. Your associate will get access
            to this data and be ready to discuss it when you have your first meeting. If you have
            any questions please us the chatbot below, or email help@fearlessfinance.com or email
            your associate directly.
          </MDTypography>
        </MDBox>
      </MDBox>

      <MDBox display="flex" sx={{ flexDirection: "column" }}>
        <Grid container>

          <Grid item xs={12} >
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={100} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Tasks and Highlights</MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel9"} onChange={handleChange("panel9")}>
                  <AccordionSummary aria-controls="panel9d-content" id="panel9d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel9");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel9 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.retirement || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.retirement || ""}
                        onChange={(value) => handleNoteChange("retirement", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>

           <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={100} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Conclusions and Next Steps</MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel8"} onChange={handleChange("panel8")}>
                  <AccordionSummary aria-controls="panel8d-content" id="panel8d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel8");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel8 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.retirement || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.retirement || ""}
                        onChange={(value) => handleNoteChange("retirement", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Monthly Expenses</MDTypography>
                        <MDTypography variant="button" color="text">
                          Summary of your monthly expenses.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>
                  <MDBox mt={2}>
                    <MDBox mt={1.625}>
                      <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
                        <AgGridReact
                          initialState={sharedData.monthlyExpensesTableData.state}
                          rowData={sharedData.monthlyExpensesTableData.rowData}
                          columnDefs={sharedData.monthlyExpensesTableData.colDefs}
                        />
                      </div>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>
              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel1"} onChange={handleChange("panel1")}>
                  <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel1");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel1 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.monthlyExpenses || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.monthlyExpenses || ""}
                        onChange={(value) => handleNoteChange("monthlyExpenses", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Annual Expenses</MDTypography>
                        <MDTypography variant="button" color="text">
                          Summary of Annual Expenses.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>

                  <MDBox mt={2}>
                    <MDBox mt={1.625}>
                      <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
                        <AgGridReact
                          initialState={sharedData.annualExpensesTableData.state}
                          rowData={sharedData.annualExpensesTableData.rowData}
                          columnDefs={sharedData.annualExpensesTableData.colDefs}
                        />
                      </div>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel2"} onChange={handleChange("panel2")}>
                  <AccordionSummary aria-controls="panel2d-content" id="panel2d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel2");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel2 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.annualExpenses || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.annualExpenses || ""}
                        onChange={(value) => handleNoteChange("annualExpenses", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Income</MDTypography>
                        <MDTypography variant="button" color="text">
                          Let us know the source of your income.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>

                  <MDBox mt={2}>
                    <MDBox mt={1.625}>
                      {/* <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
                        <AgGridReact
                          rowData={sharedData.incomeTableData.rowData}
                          columnDefs={sharedData.incomeTableData.colDefs}
                        />
                      </div> */}
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel3"} onChange={handleChange("panel3")}>
                  <AccordionSummary aria-controls="panel3d-content" id="panel3d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel3");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel3 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.income || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.income || ""}
                        onChange={(value) => handleNoteChange("income", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>

          {/* <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Savings</MDTypography>
                        <MDTypography variant="button" color="text">
                          Summary of your savings.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>

                  <MDBox mt={2}>
                    <MDBox mt={1.625}>
                      <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
                        <AgGridReact
                          rowData={sharedData.savingsTableData.rowData}
                          columnDefs={sharedData.savingsTableData.colDefs}
                        />
                      </div>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel4"} onChange={handleChange("panel4")}>
                  <AccordionSummary aria-controls="panel4d-content" id="panel4d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel4");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel4 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.savings || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.savings || ""}
                        onChange={(value) => handleNoteChange("savings", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid> */}

          {/* <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Debt</MDTypography>
                        <MDTypography variant="button" color="text">
                          Summary of your debt.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>

                  <MDBox mt={2}>
                    <MDBox mt={1.625}>
                      <div className={"ag-theme-material"} style={{ width: "100%", height: 500 }}>
                        <AgGridReact
                          initialState={sharedData.debtTableData.state}
                          rowData={sharedData.debtTableData.rowData}
                          columnDefs={sharedData.debtTableData.colDefs}
                        />
                      </div>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel5"} onChange={handleChange("panel5")}>
                  <AccordionSummary aria-controls="panel5d-content" id="panel5d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel5");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel5 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.debt || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.debt || ""}
                        onChange={(value) => handleNoteChange("debt", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid> */}

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Retirement</MDTypography>
                        <MDTypography variant="button" color="text">
                          Summary of your retirement plans.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>

                  <MDBox mt={2}>
                    <MDBox mt={1.625}>{/* Retirement data display can be added here */}</MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel6"} onChange={handleChange("panel6")}>
                  <AccordionSummary aria-controls="panel6d-content" id="panel6d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel6");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel6 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.retirement || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.retirement || ""}
                        onChange={(value) => handleNoteChange("retirement", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Card
              sx={{
                padding: 1,
                border: `${borderWidth[1]} solid ${rgba(black.main, 0.125)}`,
                borderRadius: borderRadius.xl,
                boxShadow: xs,
              }}
            >
              <MDBox minHeight={300} p={4}>
                <MDBox>
                  <MDBox display="flex" justifyContent="space-between">
                    <MDBox lineHeight={0}>
                      <MDBox>
                        <MDTypography variant="h5">Cash Use</MDTypography>
                        <MDTypography variant="button" color="text">
                          Summary of your cash use.
                        </MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>
                </MDBox>
              </MDBox>

              <MDBox mb={2} width="95%" alignSelf="center">
                <Accordion expanded={expanded === "panel7"} onChange={handleChange("panel7")}>
                  <AccordionSummary aria-controls="panel7d-content" id="panel7d-header">
                    <MDBox
                      width="100%"
                      flexDirection="row"
                      justifyContent="space-between"
                      display="flex"
                    >
                      <MDTypography
                        style={{ textTransform: "uppercase" }}
                        component="span"
                        fontSize={15}
                      >
                        Notes
                      </MDTypography>
                      <IconButton
                        size="small"
                        aria-label="delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleEditMode("panel7");
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </MDBox>
                  </AccordionSummary>
                  <AccordionDetails>
                    {!editModes.panel7 ? (
                      <MDTypography fontSize={14} color="text">
                        {sharedData.notes.cashUse || "No notes provided."}
                      </MDTypography>
                    ) : (
                      <MDEditor
                        value={sharedData.notes.cashUse || ""}
                        onChange={(value) => handleNoteChange("cashUse", value)}
                      />
                    )}
                  </AccordionDetails>
                </Accordion>
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>
    </MDBox>
  );
}

export default Summary;
