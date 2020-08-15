import React from "react";
import ReactDOM from "react-dom";
import AppRouter from "./AppRouter";
import "./styles/main.css";
import keycloak from "./keycloak";
import jwtDecode from "./utils/jwtDecode";
//Initialization of the keycloak instance
keycloak
  .init({ onLoad: "login-required" })
  .success((authenticated) => {
    if (!authenticated) {
      window.location.reload();
    } else {
      console.info("Authenticated");
    }

    ReactDOM.render(<AppRouter />, document.getElementById("root"));

    //store authentication tokens in sessionStorage for usage in app
    sessionStorage.setItem("authentication", keycloak.token);
    sessionStorage.setItem("refreshToken", keycloak.refreshToken);
    const accessToken = sessionStorage.getItem("authentication");
    const user = jwtDecode(keycloak.token);
    sessionStorage.setItem("userName", user.preferred_username);
    sessionStorage.setItem("userPublicId", user.sub);

    //to regenerate token on expiry
    setTimeout(() => {
      keycloak
        .updateToken(70)
        .success((refreshed) => {
          if (refreshed) {
            console.debug("Token refreshed" + refreshed);
          } else {
            console.warn(
              "Token not refreshed, valid for " +
                Math.round(
                  keycloak.tokenParsed.exp +
                    keycloak.timeSkew -
                    new Date().getTime() / 1000
                ) +
                " seconds"
            );
          }
        })
        .error(() => {
          console.error("Failed to refresh token");
        });
    }, 60000);
  })
  .error(() => {
    console.error("Authenticated Failed");
  });
