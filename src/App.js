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
import { useState, useEffect, useMemo, useContext } from "react";

// react-router components
import { Routes, Route, Navigate, useLocation, createBrowserRouter } from "react-router-dom";

// @mui material components
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// Material Dashboard 2 PRO React examples
import Sidenav from "examples/Sidenav";

// Material Dashboard 2 PRO React themes
import theme from "assets/theme";
// Material Dashboard 2 PRO React Dark Mode themes
import themeDark from "assets/theme-dark";

// Material Dashboard 2 PRO React routes
import routes from "routes";

// Material Dashboard 2 PRO React contexts
import { useMaterialUIController, setMiniSidenav, setOpenConfigurator } from "context";

// Images
import logoLight from "assets/images/logo2-light.png";
import logoDark from "assets/images/logo-dark.png";
import { sideBarRoutes } from "routes";
import Basic from "layouts/authentication/sign-in/basic";
import ProtectedRoute from "authentication/components/ProtectedRoute";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";

// const AppContainer = () => {
//   const [controller] = useMaterialUIController();
//   const { darkMode } = controller;

//   const getRoutes = (allRoutes) =>
//     allRoutes.map((route) => {
//       if (route.collapse) {
//         return getRoutes(route.collapse);
//       }

//       if (route.route) {
//         return (
//           <Route
//             exact
//             path={route.route}
//             element={route.component}
//             key={route.key}
//             action={route?.action}
//           />
//         );
//       }

//       return null;
//     });

//   const { pathname } = useLocation();

//   console.log(pathname);

//   return (
//     <ThemeProvider theme={darkMode ? themeDark : theme}>
//       <CssBaseline />
//       {pathname != "/login" && (
//         <Sidenav
//           color={sidenavColor}
//           brand={(transparentSidenav && !darkMode) || whiteSidenav ? logoDark : logoLight}
//           brandName="Fearless Finance"
//           routes={routes}
//           onMouseEnter={handleOnMouseEnter}
//           onMouseLeave={handleOnMouseLeave}
//         />
//       )}
//       <Routes defaultPath="/home">
//         <Route path="/" element={<App />} />
//         <Route path="/login" element={<Basic />} />
//         <Route path="*" element={<>Page not Found</>} />
//         {getRoutes([...routes, ...sideBarRoutes])}
//       </Routes>
//     </ThemeProvider>
//   );
// };

function App() {
  const [controller, dispatch, sidenavColor, transparentSidenav, whiteSidenav, miniSidenav] =
    useMaterialUIController();
  const { darkMode } = controller;
  const { pathname } = useLocation();

  const getRoutes = (allRoutes) =>
    allRoutes.map((route) => {
      if (route.collapse) {
        return getRoutes(route.collapse);
      }

      if (route.route && route.route !== "/myusers") {
        return (
          <Route
            exact
            path={route.route}
            element={<ProtectedRoute>{route.component}</ProtectedRoute>}
            key={route.key}
            action={route?.action}
          />
        );
      }

      return null;
    });

  // state
  const [onMouseEnter, setOnMouseEnter] = useState(false);

  // Open sidenav when mouse enter on mini sidenav
  const handleOnMouseEnter = () => {
    if (miniSidenav && !onMouseEnter) {
      setMiniSidenav(dispatch, false);
      setOnMouseEnter(true);
    }
  };

  // Close sidenav when mouse leave mini sidenav
  const handleOnMouseLeave = () => {
    if (onMouseEnter) {
      setMiniSidenav(dispatch, true);
      setOnMouseEnter(false);
    }
  };

  // Setting page scroll to 0 when changing the route
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [pathname]);

  return (
    <ThemeProvider theme={darkMode ? themeDark : theme}>
      <CssBaseline />
      {pathname != "/login" && (
        <Sidenav
          color={sidenavColor}
          brand={(transparentSidenav && !darkMode) || whiteSidenav ? logoDark : logoLight}
          brandName="Fearless Finance"
          routes={routes}
          onMouseEnter={handleOnMouseEnter}
          onMouseLeave={handleOnMouseLeave}
        />
      )}
      <Routes defaultPath="/home">
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <App />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Basic />} />
        <Route path="*" element={<>Page not Found</>} />
        {getRoutes([...routes, ...sideBarRoutes])}
      </Routes>
    </ThemeProvider>
  );
}

export default App;
