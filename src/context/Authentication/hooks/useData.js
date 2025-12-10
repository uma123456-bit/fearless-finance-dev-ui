// src/App.js
import React from "react";
import { useQuery } from "@tanstack/react-query";

const useAuth = (endpoint, authFn) => {
  const { data, error, isLoading } = useQuery([endpoint], authFn);

  return {
    data,
    error,
    isLoading,
  };
};

export { useAuth };
