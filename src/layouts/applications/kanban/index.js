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

import { useEffect, useState } from "react";

// @asseinfo/react-kanban components
import Board from "@asseinfo/react-kanban";

// react-html-parser components
import parse from "html-react-parser";

// uuid is a library for generating unique id
import { v4 as uuidv4 } from "uuid";

// @mui material components
import Icon from "@mui/material/Icon";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";

// Material Dashboard 2 PRO React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// Kanban application components
import Header from "layouts/applications/kanban/components/Header";

// Data
import boards from "layouts/applications/kanban/data";

// Material Dashboard 2 PRO React context
import { useMaterialUIController } from "context";
import BaseLayout from "layouts/pages/financials/components/BaseLayout";

import { Card, Divider, Grid, Grow, Step, StepLabel, Stepper } from "@mui/material";
import Sidenav from "layouts/pages/account/settings/components/Sidenav";
import DataTable from "examples/Tables/DataTable";
import dataTableData from "../data-tables/data/dataTableData";

import About from "../wizard/components/About";
import Account from "../wizard/components/Account";
import Address from "../wizard/components/Address";
import MDEditor from "components/MDEditor";

import colors from "assets/theme/base/colors";
import boxShadows from "assets/theme/base/boxShadows";
import borders from "assets/theme/base/borders";
import Income from "../wizard/components/Income/Income";
import Profile from "layouts/pages/users/new-user/components/Profile";
import MonthlyExpenses from "../wizard/components/MonthlyExpenses/MonthlyExpenses";
import AnnualExpenses from "../wizard/components/AnnualExpenses/AnnualExpenses";
import DebtTable from "../wizard/components/Savings/Savings";

// Material Dashboard 2 PRO React Helper Function
import rgba from "assets/theme/functions/rgba";
import Retirement from "../wizard/components/Retirement/Retirement";
import CashUse from "../wizard/components/CashUse/CashUse";
import Summary from "../wizard/components/Summary/Summary";

//third party
import { useForm, FormProvider } from "react-hook-form";
import { useGetScenarios } from "authentication/hooks/useGetScenarios";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";

import React, { createContext, useContext } from "react";

import { SharedDataProvider, useSharedDataContext } from "./providers/SharedDataProvider";
import PropTypes from "prop-types";
import { transformMonthlyExpenses } from "../wizard/components/MonthlyExpenses/helpers/transformMonthlyExpenses";
import { transFormSavingsData } from "../wizard/components/Savings/helpers/transformSavingsData";
import { incomeTransformData } from "../wizard/components/Income/helpers/transformData";
import { StepContentWrapper } from "./components/StepContentWrapper/StepContentWrapper";
import { NotesEditor } from "./components/NotesEditor/NotesEditor";

const { borderWidth, borderRadius } = borders;
const { md, xs } = boxShadows;

function getSteps() {
  return [
    "About",
    "Income",
    "Monthly Expenses",
    "Annual Expenses",
    "Savings/Debt",
    "Retirement",
    "Cash/Use",
    "Summary",
  ];
}

export const GetStepContent = ({ stepIndex }) => {
  const [authController, authDispatch] = useAuthenticationProvider();
  const { data: scenarios } = useGetScenarios(authController?.user?.id);

  const about = [];
  const income = [];
  const savings = [];
  const monthlyExpenses = [];
  const annualExpenses = [];
  const retirement = [];

  if (scenarios && scenarios?.length >= 0) {
    // console.log("scenarios", scenarios);
    scenarios.forEach((scenario) => {
      about.push({
        firstName: authController?.user?.first_name,
        lastName: authController?.user?.last_name,
        birthYear: scenario?.birthyear,
      });
      income.push({
        scenarioId: scenario?.id,
        incomes: scenario?.incomes,
        spouseIncomes: scenario?.spouse_incomes,
        annualIncomes: scenario?.annual_after_tax_incomes,
        isMarried: scenario?.married,
      });
      savings.push({
        scenarioId: scenario?.id,
        accounts: scenario?.savings_accounts,
        debts: scenario?.debts,
      });
      monthlyExpenses.push({
        scenarioId: scenario?.id,
        monthlyExpenses: scenario?.expense_targets,
      });
      annualExpenses.push({
        scenarioId: scenario?.id,
        annualExpenses: scenario?.annual_need_targets,
      });

      retirement.push({
        scenarioId: scenario?.id,
        isRetired: scenario?.retired,
        retirementAge: scenario?.retirement_age,
        retirementContribution: scenario?.incomes?.[0]?.retirement_contribution_val,
        retirementContributionType: scenario?.incomes?.[0]?.retirement_contribution_type,
        employerRetirementContribution: scenario?.incomes?.[0]?.emp_retirement_contribution_val,
        employerRetirementContributionType:
          scenario?.incomes?.[0]?.emp_retirement_contribution_type,
      });
    });
  }

  switch (stepIndex) {
    case 0:
      return <About data={about?.[0]} />;
    case 1:
      return <Income data={income} />;
    case 2:
      return <MonthlyExpenses data={monthlyExpenses} />;
    case 3:
      return <AnnualExpenses data={annualExpenses} />;
    case 4:
      return <DebtTable data={savings} />;
    case 5:
      return <Retirement data={retirement} />;
    case 6:
      return <CashUse />;
    case 7:
      return <Summary />;
    default:
      return null;
  }
};

GetStepContent.propTypes = {
  stepIndex: PropTypes.number.isRequired, // Ensure stepIndex is required
};

function Kanban() {
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;

  const [activeStep, setActiveStep] = useState(0);
  const steps = getSteps();
  const isLastStep = activeStep === steps.length - 1;

  const methods = useForm();
  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <SharedDataProvider>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <DashboardLayout>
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
                transformOrigin: "left top",
              }}
            >
              <MDBox>
                <MDBox mt={10}>
                  <Card>
                    <MDBox mt={-3} mx={2}>
                      <Stepper activeStep={activeStep} alternativeLabel>
                        {steps.map((label, idx) => (
                          <Step key={label} onClick={() => setActiveStep(idx)}>
                            <StepLabel>{label}</StepLabel>
                          </Step>
                        ))}
                      </Stepper>
                    </MDBox>
                    <MDBox p={2}>
                      <MDBox>
                        {/* Move useSharedDataContext inside the SharedDataProvider */}
                        <StepContentWrapper
                          activeStep={activeStep}
                          isLastStep={isLastStep}
                          handleNext={() => setActiveStep(activeStep + 1)}
                          handleBack={() => setActiveStep(activeStep - 1)}
                        />
                      </MDBox>
                    </MDBox>
                  </Card>
                </MDBox>
                <MDBox>
                  <MDBox display="flex" justifyContent="flex-end" m={2}>
                    <Header />
                  </MDBox>
                </MDBox>
              </MDBox>
            </Grow>
          </DashboardLayout>
        </form>
      </FormProvider>
    </SharedDataProvider>
  );
}

export default Kanban;
