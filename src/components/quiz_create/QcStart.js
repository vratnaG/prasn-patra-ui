import React, { useState } from "react";
import "../../styles/qcstartpage.css";
import "../../styles/popup.css";
import "../../styles/qc.css";
import { qcAddSection } from "../../utilities/QuizCreateUtils";
import CONF from "../../config.json";
import Loading from "../Loading";
import { useHistory } from "react-router-dom";
import Popup from "reactjs-popup";
import { useTranslation } from "react-i18next";
import imgUrlResolver from '../../utilities/api';
import QuizKeyPage from "../../pages/QuizKeyRequired";

function EditLogo(props) {
  var logoUrl = CONF.defaultLogo;

  return (
    <div className="center-hv-1">
      <a className="close" onClick={props.close}>
        &times;
      </a>
      <input
        type="text"
        placeholder={"enter URL"}
        onChange={(e) => {
          logoUrl = e.target.value;
        }}
      />
      <div className="display-t4-1">Or</div>

      <input type="file" id="q-logo-file" />

      <button className="btn-square-1">
        <label for="q-logo-file">Upload</label>
      </button>

      <div className="vspace-0" />
      <button
        className="btn-round-1"
        onClick={() => {
          props.updateQuiz("logo", logoUrl);
          props.close();
        }}
      >
        Update
      </button>
    </div>
  );
}
function SectionList(props) {
  return (
    <div>
      {props.data.map((item, index) => (
        <div onClick={() => props.onEdit(index)}>
          {index != 0 && (
            <div className="li-sep-1">
              <hr />
            </div>
          )}
          <div className="li-body-1">
            <div className="square-round-1">
              <span>{"S " + (index + 1)}</span>
            </div>
            <div className="li-content-1">
              <div className="t4-3">{item.description.text}</div>
              <div className="t4-4">Section {index + 1}</div>
            </div>
            <div className="li-action-1">
              <button onClick={() => props.onEdit(index)}>
                <i className="fa fa-chevron-right" />
              </button>
              {/* <button onClick={() => props.onDeleteSection(index)}>
              <i className="fa fa-trash" />
              </button> */}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function QcStart(props) {
  const { t } = useTranslation();
  console.log("start", props.quizdata);
  const [logo, setLogo] = useState(false);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  function updateQuiz(attr, value) {
    let quizdata = props.quizdata;
    quizdata.quiz[attr] = value;
    props.dispatch({
      nav: {
        page: "quiz",
        sectionId: "NA",
        questionId: "NA",
      },
      quizdata: quizdata,
    });
  }

  function addSection() {
    props.dispatch({
      nav: {
        page: "section",
        sectionId: props.quizdata.quiz.sections.length,
        questionId: "NA",
      },
      quizdata: qcAddSection(props.quizdata),
    });
  }

  function editSection(index) {
    props.dispatch({
      nav: {
        page: "section",
        sectionId: index,
        questionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }

  function publish_init() {
    setLoading(true);
    props.dispatch({
      nav: {
        page: "publish",
        sectionId: "NA",
        questionId: "NA",
        optionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }

  return (
    <div>
      {loading && <Loading />}
      <div className="nav header-1">
        <button id="back_button" onClick={() => history.push("/")}>
          <i className="fa fa-chevron-left" />
        </button>
        <button className="btn-round-1" onClick={() => publish_init()}>
          {t("publish")}
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="top-body-1">
            <div className="img-wrap">
              <Popup
                trigger={
                  <button className="close" onClick={() => setLogo(true)}>
                    <i className="fa fa-pencil" />
                  </button>
                }
                modal
              >
                {(close) => <EditLogo updateQuiz={updateQuiz} close={close} />}
              </Popup>

              <img className="top-logo-1" src={imgUrlResolver(props.quizdata.quiz.logo)} />
            </div>
            <div className="li-content-1">
              <div>
                <input
                  className="t4-2"
                  type="text"
                  value={props.quizdata.quiz.title}
                  placeholder="Enter title"
                  onChange={(e) => updateQuiz("title", e.target.value)}
                />
              </div>
              <div>
                <input
                  className="t4-3"
                  type="text"
                  value={props.quizdata.quiz.subTitle}
                  placeholder="Enter subtitle"
                  onChange={(e) => updateQuiz("subTitle", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div>
            <select
              className="btn-round-1"
              value={props.quizdata.quiz.language}
              onChange={(e) => updateQuiz("language", e.target.value)}
            >
              <option value="english">{t("english")}</option>
              <option value="hindi">{t("hindi")}</option>
            </select>
          </div>
          <div className="vspace-0" />
          <div className="nav">
            <label>Max Time in Sec</label>

            <input
              type="number"
              value={props.quizdata.quiz.maxTimeSec ? props.quizdata.quiz.maxTimeSec : 0}
              onChange={(e) => updateQuiz("maxTimeSec", e.target.value)}
            />
          </div>
          <div className="nav">
            <label>Protected</label>
            <input
              type="checkbox"
              checked={props.quizdata.quiz.protected}
              onChange={(e) => updateQuiz("protected", e.target.checked)}
            />
          </div>
          {props.quizdata.quiz.protected && <p>Key will be available after publishing</p>}
          <div>
            <div className="display-t4-1">Sections</div>
            <SectionList data={props.quizdata.quiz.sections} onEdit={editSection} />
            <div className="vspace-1" />
            <button className="btn-round-1" onClick={() => addSection()}>
              {t("add_section")}
            </button>
          </div>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}

export default QcStart;
