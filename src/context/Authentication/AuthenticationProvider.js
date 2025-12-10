import { createContext, useContext, useMemo, useReducer } from "react";
import PropTypes from "prop-types";
import { useQueryClient } from "@tanstack/react-query";
import { login } from "./api/authenticationApi";

const AuthenticationContext = createContext();
AuthenticationContext.displayName = "AuthenticationContext";

// Auth reducer function
function reducer(state, action) {
  switch (action.type) {
    case "LOGIN": {
      return { ...state, loggedInState: true, accesssToken: action.value };
    }
    case "LOGOUT": {
      return { ...state, loggedInState: false, accesssToken: "" };
    }
    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}

// Auth Provider
function AuthenticationProvider({ children }) {
  const initialState = {
    loggedInState: false,
    accesssToken: "",
  };

  const [controller, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => [controller, dispatch], [controller, dispatch]);

  return <AuthenticationContext.Provider value={value}>{children}</AuthenticationContext.Provider>;
}

// Material Dashboard 2 PRO React custom hook for using context
function useAuthenticationProvider() {
  const context = useContext(AuthenticationContext);

  if (!context) {
    throw new Error(
      "useAuthenticationController should be used inside the AuthenticationProvider."
    );
  }

  return context;
}

// Typechecking props for the MaterialUIControllerProvider
AuthenticationProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Context module functions
const setLogin = (dispatch, value) => dispatch({ type: "LOGIN", value });
const setLogout = (dispatch, value) => dispatch({ type: "LOGOUT", value });

export { AuthenticationProvider, useAuthenticationProvider, setLogin, setLogout };
