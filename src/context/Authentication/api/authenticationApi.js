import { API_URL } from "../constants";
import axiosInstance from "../services/axiosInstance";
import { errorHandler } from "./helpers/errorHandler";

export async function login(data) {
  try {
    let res = await axiosInstance.post(`/auth/sign_in`, data);

    return res;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function logout() {
  try {
    let res = await axiosInstance.delete(`/auth/sign_out`);

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function register(data) {
  if (data)
    try {
      let res = await axiosInstance.post(`${API_URL}/auth`, data);

      return res.data;
    } catch (e) {
      throw errorHandler(e);
    }
}

export async function confirmation(email) {
  try {
    let res = await axiosInstance.post(`/auth/confirmation`, { email });

    return res;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function forgotPassword(email) {
  try {
    let res = await axiosInstance.post(`/auth/password`, {
      email,
      redirect_url: "https://www.fearlessfinance.com/users/sign_in",
    });

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}
