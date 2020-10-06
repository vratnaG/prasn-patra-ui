import React, { useState, useContext } from "react";
import { useHistory } from "react-router-dom";
import CONF from "../config.json";
import Popup from "reactjs-popup";
import imgUrlResolver from '../utilities/api';
import { useTranslation } from "react-i18next";
import { UserContext } from "../routes";

const initialState = {
  code: null,
  type: "quiz",
  language: "English",
  logo: "http://picsum.photos/150",
  title: "",
  subTitle: "",
  tags: [],
  instructions: { text: "", attachments: [] },
  sections: [],
  // published: false,
  // expire: new Date().toISOString(),
  // scheduledResult: new Date().toISOString(),
};

const description = {
  text: "Instructions",
  attachments: [],
};

function EditLogoPopup(props) {
  var logoUrl = CONF.defaultLogo;
  function uploadFile(evt) {
    var file = evt.target.files[0]
    var data = new FormData();
    data.append("file", file);
    data.append("filename", "qt.jpg");
    var url = CONF.imgBaseURL;
    fetch(url, {
      method: 'POST',
      body: data
    })
      .then((response) => response.json())
      .then((data) => logoUrl = data.url);

  }



  return (
    <div className="center-v-1">
      <button onClick={props.close}>&times;</button>
      <input
        type="text"
        placeholder={"enter URL"}
        onChange={(e) => {
          logoUrl = e.target.value;
        }}
      />
      <div className="display-t4-1">Or</div>
      <input type="file" id="q-logo-file" onChange={(e) => uploadFile(e)} />
      <button className="btn-square-1">
        <label for="q-logo-file">Upload</label>
      </button>
      <div className="vspace-0" />
      <button
        className="btn-round-1"
        onClick={() => {
          props.onUpdate("logo", logoUrl);
          props.close();
        }}
      >
        update
      </button>
    </div>
  );
}

function QuizCreatePage() {
  const userProfile = useContext(UserContext)
  const { t } = useTranslation();
  const history = useHistory();

  const [prasnPatra, setPrasnPatra] = useState(initialState);

  function updateQuiz(attr, value) {
    console.log("updating");
    let newprasnPatra = { ...prasnPatra };
    newprasnPatra[attr] = value;
    setPrasnPatra(newprasnPatra);
  }

  function quiz_init() {
    const bankUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra/"
    fetch(bankUrl, {
      method: "POST",
      body: JSON.stringify(prasnPatra),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("quiz created: ", data);
        //init_instr(data.id);
        history.push("/edit/" + data.id);
      });
  }
  function init_instr(id) {

    const tagUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId +
      "/quizbank/" + id + "/tags"

    const instrUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId +
      "/quizbank/" + id + "/instructions"

    fetch(tagUrl, {
      method: "POST",
      body: JSON.stringify({ tags: [] }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("tags created: ", data);
      });

    fetch(instrUrl, {
      method: "POST",
      body: JSON.stringify(description),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("instructions created: ", data);
      });
  }
  //  if(!initialized){
  //   UserService.initKeycloak()
  //  }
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
            <div>
              <img
                id="title_logo"
                className="title_logo"
                src={imgUrlResolver(prasnPatra.logo)}
                alt="Avatar"
                width="150"
                height="150"
              />
              <Popup
                modal={true}
                trigger={
                  <button className="btn-round-1">
                    <i className="fa fa-pencil" />
                  </button>
                }
                closeOnDocumentClick={true}
              >
                {(close) => <EditLogoPopup onUpdate={updateQuiz} close={close} />}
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
              />
              <div className="vspace-0" />
              <input
                type="text"
                id="quiz_subtitle"
                className="t4-3"
                value={prasnPatra.subTitle}
                placeholder="Enter subtitle"
                onChange={(e) => updateQuiz("subTitle", e.target.value)}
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

            <button className="btn-square-1" onClick={() => quiz_init()}>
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
