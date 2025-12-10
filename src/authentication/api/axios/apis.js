// src/fetchData.js
import axiosClient from "../../api/axios/client";
import AuthContext from "authentication/AuthenticationContext";
import { errorHandler } from "authentication/helpers/errorHandler";
import { useContext } from "react";
import { API_URL, CLIENT_ID, SECRET } from "./constants";

export async function updateProfile(userId, data) {
  try {
    const form_data = new FormData();
    for (let key in data) form_data.append(key, data[key]);

    let res = await axiosClient.put(`${c.UPDATE_PROFILE}/${userId}`, form_data);
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function getUserSummary(month, year) {
  try {
    let user = await AsyncStorage.getItem("user");
    user = JSON.parse(user);

    let res;
    res = await axiosClient.get(
      `/users/${user.data.data.id}/summary?date[month]=${month}&date[year]=${year}`
    );

    return res ? res.data : undefined;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function getUserTransactions(month, year) {
  try {
    let res = await axiosClient.get(`${API_URL}/transactions?date=all`);
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function getUserProfile() {
  try {
    let res = await axiosClient.get(`${API_URL}/user_profile`);
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function getUserTargets() {
  try {
    let user = await AsyncStorage.getItem("user");
    user = JSON.parse(user);
    let res = await axiosClient.get(`${API_URL}/users/${user.data.data.id}/targets`);

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function getExpenseCategries() {
  try {
    let res = await axiosClient.get(`${API_URL}/expense_categories`);

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function getAnnualCategories() {
  try {
    let res = await axiosClient.get(`${API_URL}/annual_need_categories`);

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function updateTransactionItemCategory(data, id, transactionType) {
  let transaction = {
    transaction: {
      amount: data.amount,
      name: data.name,
      transaction_date: data.transaction_date,
      expense_category_id: data.expense_category_id,
      annual_need_category_id: data.annual_need_category_id,
      transaction_type: transactionType,
    },
  };

  try {
    let res = await axiosClient.patch(`${API_URL}/transactions/${id}`, transaction);

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function updateTransactionItem(id, data) {
  try {
    let res = await axiosClient.patch(`${API_URL}/transactions/${id}`, {
      transaction: {
        amount: data.amount,
        name: data.name,
        transaction_date: data.transaction_date,
        expense_category_id: data.expense_category_id,
        annual_need_category_id: data.annual_need_category_id,
        transaction_type: data.transaction_type,
      },
    });
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function addTransaction(data) {
  try {
    let res = await axiosClient.post(`${API_URL}/transactions`, {
      transaction: {
        amount: data.amount,
        name: data.name,
        transaction_date: data.transaction_date,
        expense_category_id: data.expense_category_id,
        annual_need_category_id: data.annual_need_category_id,
        transaction_type: data.transaction_type,
      },
    });
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function updateExpenseCategory(id, data) {
  try {
    let res = await axiosClient.patch(`${API_URL}/expense_targets/${id}`, data);

    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function updateAnnualCategory(id, data) {
  try {
    let res = await axiosClient.patch(`${API_URL}/annual_need_targets/${id}`, data);
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function completed_intro() {
  let user = await AsyncStorage.getItem("user");

  user = JSON.parse(user);
  try {
    let res = await axiosClient.get(`${API_URL}/users/${user.data.data.id}/completed_intro`);
    return res;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function createPlaidItem(plaidInfo) {
  try {
    let res = await axiosClient.post(`${API_URL}/plaid_items`, {
      public_token: plaidInfo.publicToken,
      plaid_id: plaidInfo.metadata.linkSessionId,
      metadata: plaidInfo.metadata,
    });

    return res.data;
  } catch (e) {
    console.log(e);
    throw errorHandler(e);
  }
}
export async function createLinkTokenFromPlaid(user) {
  let defaultOptions = {
    client_id: CLIENT_ID,
    secret: SECRET,
    user: {
      client_user_id: user.data.data.id.toString(),
    },
    client_name: "FearlessFinance",
    products: ["transactions"],
    country_codes: ["US"],
    language: "en",
    webhook: `https://www.fearlessfinance.com/users/${user.data.data.id}/plaid_webhooks/incoming`,
  };

  let androidObject = {
    ...defaultOptions,
    android_package_name: "com.fearlessfinance.application",
  };
  let iosObject = {
    ...defaultOptions,
    redirect_uri: "https://www.fearlessfinance.com/ios_callback",
  };

  let finalOptions = Platform.OS === "ios" ? iosObject : androidObject;

  try {
    let response = await axios.post(
      "https://production.plaid.com/link/token/create",
      {
        ...finalOptions,
      },
      {
        headers: {
          common: {
            "Content-Type": "application/json",
          },
        },
      }
    );

    return response.data.link_token;
  } catch (e) {
    console.log("error");
    throw errorHandler(e);
  }
}
export async function getPlaidItems() {
  try {
    let res = await axiosClient.get(`${API_URL}/plaid_items`);
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}

export async function deletePlaidItem(id) {
  try {
    let res = await axiosClient.delete(`${API_URL}/plaid_items/${id}`);
    return res.data;
  } catch (e) {
    throw errorHandler(e);
  }
}
