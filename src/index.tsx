import React from "react";
import ReactDOM from "react-dom";
import AppRouter from "./routes";
import "./styles/main.css";
import "./styles/shapes.css";
import "./styles/fonts.css";
// import "./styles/qc.css";

import TranslationService from "./services/TranslationService"

const renderApp = () => ReactDOM.render(<AppRouter/>, document.getElementById("root"));

TranslationService.initLang("en")

renderApp()