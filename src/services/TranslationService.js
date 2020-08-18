import React from "react";
import ReactDOM from "react-dom";
import i18n from "i18next";
import {initReactI18next } from "react-i18next";
import en from "../localization/en.json"
import hi from "../localization/hi.json"
import te from "../localization/te.json"


const initLang = (prefLang) =>{
    i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
      resources: {
        en: {
          translation:en
        },
        hi: {
            translation:hi 
        },
        te:{
          translation:te 
      },
      },
      lng: prefLang,
      fallbackLng: "en",
  
      interpolation: {
        escapeValue: false
      }
    });
}

export default{initLang}


