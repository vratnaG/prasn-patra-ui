import React, { useState, useContext } from "react";
import { useHistory } from "react-router-dom";
import CONF from "../config.json";
import Popup from "reactjs-popup";
import imgUrlResolver from '../utilities/api';
import { useTranslation } from "react-i18next";
import { UserContext } from "../PrasnPatraRoutes";
import EditLogoPopup from "../components/EditLogoPopup";
import axios from "axios";
import { authFetch } from "../authProvider.tsx";

const initialState = {
  code: null,
  type: "quiz",
  language: "en",
  logo: "http://picsum.photos/150",
  title: "",
  category: "",
  tags: [],
  instructions: { text: "", attachments: [] },
  sections: [],
  // published: false,
  // expire: new Date().toISOString(),
  // scheduledResult: new Date().toISOString(),
};

function QuizCreatePage() {
  const userProfile = useContext(UserContext)
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const { t } = useTranslation();
  const history = useHistory();

  const [prasnPatra, setPrasnPatra] = useState(initialState);

  function updateQuiz(attr, value) {
    //console.log("updating");
    let newprasnPatra = { ...prasnPatra };
    newprasnPatra[attr] = value;
    setPrasnPatra(newprasnPatra);
  }

  function quiz_init() {
    const bankUrl = CONF.baseUrl + "user/" + userProfile.userId + "/prasn-patra/"
    authFetch(bankUrl, {
      method: "POST",
      body: JSON.stringify(prasnPatra),
    })
      .then((response) => response.json())
      .then((data) => {
        //console.log("quiz created: ", data);
        //init_instr(data.id);
        history.push("/edit/" + data.id);
      }).catch(
        (err) => {
          alert(JSON.stringify(err))
        }
      )
      ;
  }

  return (
    <div className="page-container">
      <div className="nav header-1">
        <button onClick={() => history.push("/?view=quiz_bank")}>
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="center-v-1">
            <div className="logo-container">
              <img
                className="logo-wh100"
                src={imgUrlResolver(prasnPatra.logo)}
                alt="Avatar"
              />
              <Popup
                modal={true}
                trigger={
                  <button className="top-right btn-circle-1">
                    <i className="fa fa-pencil" />
                  </button>
                }
                closeOnDocumentClick={true}
              >
                {(close) => <EditLogoPopup onUpdate={(val) => updateQuiz("logo", val)} close={close} />}
              </Popup>
            </div>
            <div className="vspace-1" />
            <div>
              <input
                type="text"
                id="quiz_title"
                className="t4-2"
                value={prasnPatra.title}
                placeholder="Enter title"
                onChange={(e) => updateQuiz("title", e.target.value)}
                required={true}
              />
              <div className="vspace-0" />
              <input
                type="text"
                id="quiz_category"
                className="t4-3"
                value={prasnPatra.category}
                placeholder="Enter category"
                onChange={(e) => updateQuiz("category", e.target.value)}
              />
              <div className="vspace-0" />
              <select
                id="quiz_language"
                className="btn-round-1"
                value={prasnPatra.language}
                onChange={(e) => updateQuiz("language", e.target.value)}
              >
                <option value="en">{t("english")}</option>
                <option value="hi">{t("hindi")}</option>
              </select>
            </div>

            <div className="vspace-1" />

            <button className="btn-square-1" onClick={() => quiz_init()} disabled={!prasnPatra.title.trim().length}>
              <div className="t4-3">
                {t("create")} <i className="fa fa-arrow-right" />
              </div>
            </button>
          </div>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}

export default QuizCreatePage;
