import React from "react";
import ReactDOM from "react-dom";
import i18n from "i18next";
import {initReactI18next } from "react-i18next";

const initLang = (prefLang) =>{
    i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
      resources: {
        en: {
          translation: {
            "quiz_bank": "Quiz Bank",
            "quiz_shelf": "Quiz shelf",
            "discover": "discover",
            "create_quiz": "Create"
          }
        },
        hi: {
            translation: {
              "quiz_bank": "प्रश्न पत्र बैंक",
              "quiz_shelf": "प्रश्न संग्रह",
              "discover": "खोजे",
              "create_quiz": "प्रश्न पत्र बनाएं"
            }
        }
      },
      lng: prefLang,
      fallbackLng: "en",
  
      interpolation: {
        escapeValue: false
      }
    });
}

export default{initLang}


