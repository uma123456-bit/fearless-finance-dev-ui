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

import { useContext, useState } from "react";
// react-router-dom components
import { Link, useNavigate } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";

// @mui icons
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";

// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

// Authentication layout components
import BasicLayout from "layouts/authentication/components/BasicLayout";

// Images
import bgImage from "assets/images/bg-sign-in-basic.jpeg";

//local imports

import { useMutation } from "@tanstack/react-query";
import { logout } from "context/Authentication/api/authenticationApi";
import { setLogin } from "context/Authentication/AuthenticationProvider";
import { setLogout } from "context/Authentication/AuthenticationProvider";
import AuthContext from "authentication/AuthenticationContext";

import useSignIn from "react-auth-kit/hooks/useSignIn";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { login } from "authentication/helpers/login";
import { useUser } from "authentication/hooks/useGetUserSummary";
import { useLazyUser } from "authentication/hooks/useGetUserSummary";
import { getUserSummaryByDate } from "authentication/hooks/useGetUserSummary";
import dayjs from "dayjs";

function Basic() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authController, authDispatch] = useAuthenticationProvider();

  const signIn = useSignIn();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await login(email, password);
    console.log(response.data);
    const userSummary = await getUserSummaryByDate(response.data.data.id, 1, dayjs().year());
    setLogin(authDispatch, {
      accessToken: response.headers["access-token"],
      user: response.data.data,
      userSummary: userSummary,
    });

    console.log({ response });

    if (
      signIn({
        auth: { token: response.headers["access-token"], type: "Bearer" },
        userState: { email: email, id: response.data.data.id },
      })
    ) {
      // Redirect or do-something
      navigate("/home");
    } else {
      //Throw error
    }
  };

  // const [userInfo, setUserInfo] = useState({ email: null, password: null });
  // const [errorState, setErrorState] = useState({ errors: [] });
  // const [controller, dispatch] = useAuthenticationProvider();

  // const hasErrors = (key) => (errorState.errors?.includes(key) ? styles.hasErrors : null);

  // const loginMutation = useMutation({
  //   mutationFn: () => login(userInfo),
  //   onSuccess: (response) => {
  //     setLogin(response.headers["access-token"]);
  //   },
  //   onError: console.log,
  // });

  // const logoutMutation = useMutation({
  //   mutationFn: () => logout(),
  //   onSuccess: (response) => {
  //     setLogout();
  //   },
  //   onError: console.log,
  // });

  // const handLogin = () => loginMutation.mutate(userInfo);

  // const handleLogout = () => logoutMutation.mutate(userInfo);

  return (
    <BasicLayout image={bgImage}>
      <Card>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="info"
          mx={2}
          mt={-3}
          p={2}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Sign in
          </MDTypography>
          <Grid container spacing={3} justifyContent="center" sx={{ mt: 1, mb: 2 }}>
            <Grid item xs={2}>
              <MDTypography component={MuiLink} href="#" variant="body1" color="white">
                <FacebookIcon color="inherit" />
              </MDTypography>
            </Grid>
            <Grid item xs={2}>
              <MDTypography component={MuiLink} href="#" variant="body1" color="white">
                <GitHubIcon color="inherit" />
              </MDTypography>
            </Grid>
            <Grid item xs={2}>
              <MDTypography component={MuiLink} href="#" variant="body1" color="white">
                <GoogleIcon color="inherit" />
              </MDTypography>
            </Grid>
          </Grid>
        </MDBox>

        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" role="form">
            <MDBox mb={2}>
              <MDInput
                type="email"
                label="Email"
                fullWidth
                // error={hasErrors("email")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                // error={hasErrors("password")}
                type="password"
                label="Password"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </MDBox>
            {/* <MDBox display="flex" alignItems="center" ml={-1}>
              <Switch checked={rememberMe} onChange={handleSetRememberMe} />
              <MDTypography
                variant="button"
                fontWeight="regular"
                color="text"
                onClick={handleSetRememberMe}
                sx={{ cursor: "pointer", userSelect: "none", ml: -1 }}
              >
                &nbsp;&nbsp;Remember me
              </MDTypography>
            </MDBox> */}
            <MDBox mt={4} mb={1}>
              <MDButton
                variant="gradient"
                color="info"
                fullWidth
                type="submit"
                onClick={handleSubmit}
              >
                sign in
              </MDButton>
            </MDBox>

            <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Don&apos;t have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-up/cover"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Sign up
                </MDTypography>
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
        {/* </form> */}
      </Card>
    </BasicLayout>
  );
}

export default Basic;
