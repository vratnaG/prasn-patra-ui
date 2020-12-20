import React from "react";
import ReactDOM from "react-dom";
// import AppRouter from "./routes";
import "./styles/main.css";
import "./styles/shapes.css";
import "./styles/fonts.css";
import "./styles/cards.css";
import "./styles/prasnpatra.css";
import "./styles/prasnpatratest.css";
import "./styles/prasnpatracard.css";

import TranslationService from "./services/TranslationService";
import PrasnPatraRoutes from "./PrasnPatraRoutes";
const lang = localStorage.getItem("lang");
TranslationService.initLang("en");
//console.log("language", lang)
const renderApp = () =>
  ReactDOM.render(<PrasnPatraRoutes/> , document.getElementById("root"));


renderApp();
