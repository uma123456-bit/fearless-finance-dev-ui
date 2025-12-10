import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "App";
import { MaterialUIControllerProvider } from "context";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Basic from "layouts/authentication/sign-in/basic";

import AuthProvider, { RequireAuth } from "react-auth-kit";
import createStore from "react-auth-kit/createStore";
import { AuthProvider as AppAuthProvider } from "authentication/AuthenticationContext";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDITZpuga7oN5LS31ZOeY95RjRUQawIxdM",
  authDomain: "fearless-finance-6b9f0.firebaseapp.com",
  projectId: "fearless-finance-6b9f0",
  storageBucket: "fearless-finance-6b9f0.firebasestorage.app",
  messagingSenderId: "949094941155",
  appId: "1:949094941155:web:87bf7e8f2941bf748d20d6",
  measurementId: "G-0XC3HTSZ08",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// Set up the DOM
const container = document.getElementById("app");
if (!container) {
  throw new Error("Failed to find the root element");
}
const root = createRoot(container);

// Instantiate the query client
const queryClient = new QueryClient();

//instantiating the store
const store = createStore({
  authName: "auth",
  authType: "cookie",
  cookieDomain: window.location.hostname,
  cookieSecure: window.location.protocol === "https:",
});

// //create the routes
// const router = createBrowserRouter([
//   {
//     path: "/*",
//     element: <App />,
//   },
//   {
//     path: "*",
//     element: <h1>Page not found: 404</h1>,
//   },
// ]);

root.render(
  <React.StrictMode>
    <AuthProvider store={store}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <QueryClientProvider client={queryClient}>
          <MaterialUIControllerProvider>
            <AppAuthProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </AppAuthProvider>
            <ReactQueryDevtools />
          </MaterialUIControllerProvider>
        </QueryClientProvider>
      </LocalizationProvider>
    </AuthProvider>
  </React.StrictMode>
);
