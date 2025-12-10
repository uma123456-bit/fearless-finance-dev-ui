import { SECRET } from "authentication/api/axios/constants";
import { CLIENT_ID } from "authentication/api/axios/constants";
import { useAuthenticationProvider } from "authentication/AuthenticationContext";
import { createLinkToken } from "plaid/createLinkToken";
import React, { useCallback, useState } from "react";

import {
  usePlaidLink,
  PlaidLinkOnSuccess,
  PlaidLinkOnEvent,
  PlaidLinkOnExit,
  PlaidLinkOptions,
} from "react-plaid-link";

// Account filtering isn't required here, but sometimes
// it's helpful to see an example.

const PlaidLinkWithOAuth = () => {
  const [token, setToken] = useState(null);
  const isOAuthRedirect = window.location.href.includes("?oauth_state_id=");
  const [authController, authDispatch] = useAuthenticationProvider();

  const request = {
    client_id: CLIENT_ID,
    secret: SECRET,
    user: {
      client_user_id: "user-id",
      phone_number: "+1 415 5550123",
    },
    client_name: "Personal Finance App",
    products: ["transactions"],
    transactions: {
      days_requested: 730,
    },
    country_codes: ["US"],
    language: "en",
    webhook: "https://sample-web-hook.com",
    redirect_uri: "https://domainname.com/oauth-page.html",
    account_filters: {
      depository: {
        account_subtypes: ["checking", "savings"],
      },
      credit: {
        account_subtypes: ["credit card"],
      },
    },
  };

  // generate a link_token when component mounts
  React.useEffect(() => {
    // do not generate a new token if page is handling an OAuth redirect.
    // instead setLinkToken to previously generated token from localStorage
    // https://plaid.com/docs/link/oauth/#reinitializing-link
    if (isOAuthRedirect) {
      setToken(localStorage.getItem("link_token"));
      return;
    }

    const token = Promise.resolve(createLinkToken(request));

    if (token) {
      token.then((token) => {
        setToken(token);
        // store link_token temporarily in case of OAuth redirect
        localStorage.setItem("link_token", token);
      });
    }
  }, []);

  const onSuccess =
    useCallback <
    PlaidLinkOnSuccess >
    ((publicToken, metadata) => {
      // send public_token to your server
      // https://plaid.com/docs/api/tokens/#token-exchange-flow
      console.log(publicToken, metadata);
    },
    []);
  const onEvent =
    useCallback <
    PlaidLinkOnEvent >
    ((eventName, metadata) => {
      // log onEvent callbacks from Link
      // https://plaid.com/docs/link/web/#onevent
      console.log(eventName, metadata);
    },
    []);
  const onExit =
    useCallback <
    PlaidLinkOnExit >
    ((error, metadata) => {
      // log onExit callbacks from Link, handle errors
      // https://plaid.com/docs/link/web/#onexit
      console.log(error, metadata);
    },
    []);

  const config = {
    // token must be the same token used for the first initialization of Link
    token,
    onSuccess,
    onEvent,
    onExit,
  };
  if (isOAuthRedirect) {
    // receivedRedirectUri must include the query params
    config.receivedRedirectUri = window.location.href;
  }

  const {
    open,
    ready,
    // error,
    // exit
  } = usePlaidLink(config);

  React.useEffect(() => {
    // If OAuth redirect, instantly open link when it is ready instead of
    // making user click the button
    if (isOAuthRedirect && ready) {
      open();
    }
  }, [ready, open, isOAuthRedirect]);

  // No need to render a button on OAuth redirect as link opens instantly
  return isOAuthRedirect ? (
    <></>
  ) : (
    <button onClick={() => open()} disabled={!ready}>
      Connect a bank account
    </button>
  );
};

export default PlaidLinkWithOAuth;
