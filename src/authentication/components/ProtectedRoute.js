import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import PropTypes from "prop-types";
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [controller, dispatch] = useAuthenticationProvider();
  let location = useLocation();

  if (!controller.loggedInState) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

export default ProtectedRoute;

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};
