import React from "react";
import axiosClient from "../authentication/api/axios/client";

export const createLinkToken = async (config) => {
  try {
    const response = await fetch("https://sandbox.plaid.com/link/token/create", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Token: localStorage.getItem("accessToken"),
      },
      body: JSON.stringify({ ...config }),
    });

    const { link_token } = await response.json();
    return link_token;
  } catch (error) {
    console.error("Token Creation Failed", error);
    throw error;
  }
};
