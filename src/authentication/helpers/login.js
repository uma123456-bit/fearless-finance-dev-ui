import React from "react";
import axiosClient from "../api/axios/client";

const storeTokes = (accessToken, refreshToken) => {
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("refreshToken", refreshToken);
};

const clearTokens = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
};

export const login = async (email, password) => {
  try {
    const response = await axiosClient.post("/auth/sign_in", { email, password });

    storeTokes(response?.headers["access-token"], response?.headers["refresh-token"]);
    //   setUser(response.data);
    // await fetchUserSummary();

    return response;
  } catch (error) {
    console.error("Login failed", error);
    throw error;
  }
};

export const logout = async () => {
  console.log("logout");
  try {
    const response = await axiosClient.delete("/auth/sign_out");
    console.log("logoutResponse", response);
    if (response) clearTokens();
    return response;
  } catch (error) {
    console.error("Logout failed", error);
    throw error;
  }
};
