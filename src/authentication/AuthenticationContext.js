import React, { createContext, useState, useEffect, useReducer, useMemo, useContext } from "react";
import axiosClient from "./api/axios/client";
import PropTypes from "prop-types";
import useSignIn from "react-auth-kit/hooks/useSignIn";

const AuthContext = createContext();
AuthContext.displayName = "AuthenticationContext";

// Auth reducer function
function reducer(state, action) {
  switch (action.type) {
    case "LOGIN": {
      return {
        ...state,
        loggedInState: true,
        accesssToken: action.value.accessToken,
        user: action.value.user,
        userSummary: action.value.userSummary,
      };
    }
    case "LOGOUT": {
      return { ...state, loggedInState: false, accesssToken: "", userData: null };
    }
    case "USER_SUMMARY": {
      return { ...state, userData: action.value.userSummary };
    }
    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}

const AuthProvider = ({ children }) => {
  const initialState = {
    loggedInState: false,
    accesssToken: "",
    user: null,
    userSummary: null,
  };

  const [user, setUser] = useState(null);

  const [controller, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => [controller, dispatch], [controller, dispatch]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Material Dashboard 2 PRO React custom hook for using context
function useAuthenticationProvider() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuthenticationController should be used inside the AuthenticationProvider."
    );
  }

  return context;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Context module functions
const setLogin = (dispatch, value) => dispatch({ type: "LOGIN", value });
const setLogout = (dispatch, value) => dispatch({ type: "LOGOUT", value });
const setUserSummary = (dispatch, value) => dispatch({ type: "USER_SUMMARY", value });

export { AuthProvider, useAuthenticationProvider, setLogin, setLogout, setUserSummary };
