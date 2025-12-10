import { useContext, useMemo, useState, useEffect } from "react";
import dayjs from "dayjs";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import { Paper, TextField } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import CategoryChart from "../../components/Cards/CategoryCard";
import FavoriteCategoryCard from "../../components/Cards/FavoriteCategoryCard";
import { useMaterialUIController, setOpenConfigurator } from "context";
import { useUser } from "authentication/hooks/useGetUserSummary";
import AuthContext from "authentication/AuthenticationContext";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { setUserSummary } from "authentication/AuthenticationContext";
import { getUserSummaryByDate } from "authentication/hooks/useGetUserSummary";

const MonthlyTab = () => {
  const [authController, authDispatch] = useAuthenticationProvider();
  const [controller, dispatch] = useMaterialUIController();
  const [selectedDate, setSelectedDate] = useState(dayjs());

  // userSummary default and controlled state by datepicker
  const [userSummary, setUserSummary] = useState({
    expense_categories: [],
    groceries_summary: [],
    flex_summary: [],
    monthly_expenses: { expenses: [] },
  });

  const { groceries_summary, flex_summary, expense_categories, monthly_expenses } =
    userSummary[0] || {};

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
  };

  useEffect(() => {
    const fetchUserSummary = async () => {
      if (authController?.user?.id) {
        const summary = await getUserSummaryByDate(
          authController.user.id,
          selectedDate.month(),
          selectedDate.year()
        );
        if (summary) {
          setUserSummary(summary);
        }
      }
    };

    fetchUserSummary();
  }, [selectedDate, authController.user.id]);

  const handleConfiguratorOpen = () => setOpenConfigurator(dispatch, true);

  return (
    <>
      <MDBox display="flex" justifyContent="center" mt={4}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            views={["year", "month"]}
            label="Year and Month"
            defaultValue={dayjs()}
            onAccept={handleDateChange}
            renderInput={(params) => <TextField {...params} helperText={null} />}
          />
        </LocalizationProvider>
      </MDBox>

      <MDBox py={0}>
        <MDBox mt={8}>
          <Grid container spacing={3} justifyContent={"center"}>
            <Grid item xs={12} md={6} lg={6}>
              <MDBox mb={3}>
                <CategoryChart
                  icon="date_range"
                  title="Flex"
                  count={flex_summary?.total ?? 0}
                  total={flex_summary?.target ?? 0}
                  progress={flex_summary?.percentage ? flex_summary.percentage : 0}
                  transactions={flex_summary?.transactions ?? []}
                  height="13.375rem"
                />
              </MDBox>
            </Grid>
            <Grid item xs={12} md={6} lg={6}>
              <MDBox mb={3}>
                <CategoryChart
                  icon="date_range"
                  title="Groceries"
                  count={groceries_summary?.total ?? 0}
                  total={groceries_summary?.target ?? 0}
                  progress={groceries_summary?.percentage ? groceries_summary.percentage : 0}
                  transactions={groceries_summary?.transactions ?? []}
                  height="13.375rem"
                  color="success"
                />
              </MDBox>
            </Grid>
          </Grid>
        </MDBox>

        <MDBox mt={3}>
          <Grid display={"flex"} justifyContent={"space-between"}>
            <Grid item xs={12} md={6}>
              <MDTypography variant="h5" fontWeight="medium">
                Favorites
              </MDTypography>
              <MDTypography variant="button" color="text">
                Monthly favorite categories. Use the configurator to remove or add more.
              </MDTypography>
            </Grid>
            <Grid item xs={12} md={6}>
              <MDButton color="dark" onClick={handleConfiguratorOpen}>
                <Icon>add</Icon>&nbsp; Add Favorite
              </MDButton>
            </Grid>
          </Grid>
        </MDBox>
        <MDBox mt={3}>
          <Grid container spacing={3}>
            {monthly_expenses?.expenses.map((category) => (
              <Grid item xs={12} md={6} lg={3} key={category.id}>
                <MDBox mb={3}>
                  <FavoriteCategoryCard
                    icon="weekend"
                    title={category.expense_category}
                    count={category.actual}
                    total={category.target}
                    percentage={{
                      progress: category.percentage,
                      color: category.group == "green" ? "success" : ("error" ?? "info"),
                      amount: category.percentage,
                      label: "than last month",
                    }}
                  />
                </MDBox>
              </Grid>
            ))}
          </Grid>
        </MDBox>
      </MDBox>
    </>
  );
};

export { MonthlyTab };
