import { useContext, useState, useEffect } from "react";
import dayjs from "dayjs";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import { TextField } from "@mui/material";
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
import { getUserSummaryByDate } from "authentication/hooks/useGetUserSummary";

const AnnualTab = () => {
  const [selectedYear, setSelectedYear] = useState(dayjs().year());
  const [authController, authDispatch] = useAuthenticationProvider();
  const [controller, dispatch] = useMaterialUIController();

  // userSummary default and controlled state by datepicker
  const [userSummary, setUserSummary] = useState({
    annual_expenses: { annual_needs: [] },
    annual_summary: {},
  });

  const { annual_expenses, annual_summary } = userSummary[0] || {};

  const handleDateChange = (date) => {
    setSelectedYear(date.year());
  };

  useEffect(() => {
    const fetchUserSummary = async () => {
      if (authController?.user?.id) {
        const summary = await getUserSummaryByDate(authController.user.id, null, selectedYear);
        if (summary) {
          setUserSummary(summary);
        }
      }
    };

    fetchUserSummary();
  }, [selectedYear, authController.user.id]);

  const handleConfiguratorOpen = () => setOpenConfigurator(dispatch, true);

  return (
    <>
      <MDBox display="flex" justifyContent="center" mt={4}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            views={["year"]}
            label="Year"
            defaultValue={dayjs()}
            onAccept={handleDateChange}
            renderInput={(params) => <TextField {...params} helperText={null} />}
          />
        </LocalizationProvider>
      </MDBox>
      <MDBox py={0}>
        <MDBox mt={8}>
          <Grid container spacing={3} justifyContent={"center"}>
            <Grid item xs={12} md={6} lg={8}>
              <MDBox mb={3}>
                <CategoryChart
                  color="secondary"
                  icon="date_range"
                  title="Annual Expenses"
                  count={annual_summary?.total ?? 0}
                  total={annual_summary?.target ?? 0}
                  progress={annual_summary?.percentage ? annual_summary.percentage : 0}
                  transactions={annual_summary?.transactions ?? []}
                  height="13.375rem"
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
                Annual favorite categories. Use the configurator to remove or add more.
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
            {annual_expenses?.annual_needs?.map((category) => (
              <Grid item xs={12} md={6} lg={3} key={category.id}>
                <MDBox mb={3}>
                  <FavoriteCategoryCard
                    icon="weekend"
                    title={category.annual_need}
                    count={category.actual}
                    total={category.target}
                    percentage={{
                      progress: category.percentage,
                      color: "purple",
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

export { AnnualTab };
