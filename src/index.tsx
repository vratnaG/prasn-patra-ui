import React from "react";
import ReactDOM from "react-dom";
import AppRouter from "./AppRouter";
import Landing from "./components/onboarding/Landing";
import "./styles/main.css";
import UserService from "./services/UserService";
import TranslationService from "./services/TranslationService"

const renderApp = () => ReactDOM.render(<AppRouter/>, document.getElementById("root"));

TranslationService.initLang("en")
// UserService.initKeycloak(renderApp);
renderApp()