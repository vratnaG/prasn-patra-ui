import React, { useState } from "react";
import { qcAddSection, refactorIds, scrollDivByIdToTop } from "../../utilities/QuizCreateUtils";
import CONF from "../../config.json";
import Loading from "../Loading";
import { useHistory } from "react-router-dom";
import Popup from "reactjs-popup";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";
import TextArea from "./TextArea";
import Upload from "../Upload";
import EditLogoPopup from "../EditLogoPopup";
import Heading from "../Heading";
import ProtectedKey from "./ProtectedKey";
import ExamRunner from "../ExamRunner";

const titleStyle = {
  display: "block",
  overflow: "hidden",
  resize: "none",
  width: "90%",
  fontFamily: "inherit",
  fontSize: "inherit",
  fontSize: "x-large",
  // backgroundColor: "mediumSpringGreen"
};

const categoryStyle = {
  display: "block",
  overflow: "hidden",
  resize: "none",
  width: "90%",
  fontFamily: "inherit",
  fontSize: "inherit",
  color: "mediumSpringGreen",
  // backgroundColor: "mediumSpringGreen"
};
const _editView = 0;
const _demoView = 1;

function SectionList(props) {
  return (
    <div>
      {props.data.map((item, index) => (
        <div onClick={() => {props.onEdit(index); scrollDivByIdToTop("sec-desc-page")}}>
          {index != 0 && (
            <div className="li-sep-1">
              <hr />
            </div>
          )}
          <div className="li-body-1">
            <div id="btn-round" className="correct">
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
  //console.log("start", props.prasnPatra);
  const [view, setView] = useState(false);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  function updateQuiz(attr, value) {
    let prasnPatra = props.prasnPatra;
    prasnPatra[attr] = value;
    props.dispatch({
      nav: {
        page: "quiz",
        sectionId: "NA",
        questionId: "NA",
      },
      prasnPatra: prasnPatra,
    });
  }

  function addSection() {
    props.dispatch({
      nav: {
        page: "section",
        sectionId: props.prasnPatra.sections.length,
        questionId: "NA",
      },
      prasnPatra: qcAddSection(props.prasnPatra),
    });
  }

  function editSection(index) {
    props.dispatch({
      nav: {
        page: "section",
        sectionId: index,
        questionId: "NA",
      },
      prasnPatra: props.prasnPatra,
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
      prasnPatra: props.prasnPatra,
    });
  }

  return (
    <div>
      {loading && <Loading />}
      {view==_editView &&<div> <div id="home_header" className="nav header-1">
        <button
          id="back_button"
          onClick={() => history.push("/?view=2")}
        >
          <i className="fa fa-chevron-left" />
        </button>
        <div
          id="pp-btn-icon-secondary"
          onClick={() =>
            props.syncQuiz({ type: "upload" }, props.prasnPatra.id)
          }
          disabled={props.disabled?true:false}
        >
          <i className="fa fa-save" />
        </div>
      </div>
      <div id="home_tab_panel" className="content-container">
        <div className="left-content"></div>
        <div className="main-content">
          <div className="flex-row-1">
            <div className="logo-container">
              <img
                className="logo-wh100"
                src={imgUrlResolver(props.prasnPatra.logo)}
              />
              <Popup
                trigger={
                  <button
                    className="btn-circle-1 top-right"
                    onClick={() => setLogo(true)}
                    disabled={props.disabled?true:false}
                  >
                    <i className="fa fa-pencil" />
                  </button>
                }
                modal
              >
                {(close) => (
                  <EditLogoPopup
                    onUpdate={(val) => updateQuiz("logo", val)}
                    close={close}
                  />
                )}
              </Popup>
            </div>
            <div className="li-content-1">
              <div id="pp-title">
                <input
                  style={{width: "strech"}}
                  className="search-input-box"
                  type="text"
                  value={props.prasnPatra.title}
                  placeholder="Enter title"
                  onChange={(e) => updateQuiz("title", e.target.value)}
                  disabled={props.disabled?true:false}
                />
              </div>
              <div className="category">
                <input
                  style={{width: "strech"}}
                  className="search-input-box"
                  type="text"
                  value={props.prasnPatra.category}
                  placeholder="Enter category"
                  onChange={(e) => updateQuiz("category", e.target.value)}
                  disabled={props.disabled?true:false}
                />
              </div>
              <div>
                <select
                  className="btn-round-1"
                  value={props.prasnPatra.language}
                  onChange={(e) => updateQuiz("language", e.target.value)}
                  disabled={props.disabled?true:false}
                >
                  <option value="en">{t("english")}</option>
                  <option value="hi">{t("hindi")}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="vspace-0" />
          <div className="nav">
            <label>Max Time in Sec</label>

            <input
              type="number"
              value={props.prasnPatra.maxTimeSec}
              onChange={(e) => updateQuiz("maxTimeSec", e.target.value)}
              disabled={props.disabled?true:false}
            />
          </div>
          <div className="nav">
            <label>Protected</label>
            <input
              type="checkbox"
              checked={props.prasnPatra.protected ? true : false}
              onChange={(e) => updateQuiz("protected", e.target.checked)}
              disabled={props.disabled?true:false}
            />
          </div>
          {props.prasnPatra.protected &&
            (props.prasnPatra.published ? (
              <ProtectedKey ppId={props.prasnPatra.id} />
            ) : (
              <p>Key will be available after publishing</p>
            ))}
          <div>
            <Heading>Sections</Heading>
            <SectionList
              data={props.prasnPatra.sections}
              onEdit={editSection}
            />
            <div className="vspace-1" />
            <div className="send-right">
              <div
                id="pp-btn-icon-primary"
                onClick={() => addSection()}
                disabled={props.disabled ? true : false}
              >
                 <i className="fa fa-plus" />
              </div>
            </div>
          </div>
          <Heading>More</Heading>
          <div id="pp-btn-secondary" onClick={() => publish_init()}>
            {t("publish")}
          </div>
          <div className="vspace-0"/>
          <div id="pp-btn-secondary" onClick={() => setView(_demoView)}>
            {t("Demo")}
          </div>
        </div>
        <div className="right-content"></div>
      </div>
      <div className="footer-1 nav">
        <div className="breadcrumb flat">
          <div className="active">Start</div>
        </div>
      </div></div>}
      {view==_demoView && <div><div className="nav header-1">
        <button
          onClick={() => setView(_editView)}
        >
          <i className="fa fa-close" />
        </button>
        </div>
        <ExamRunner prasnPatra={refactorIds(props.prasnPatra)}/></div>}
    </div>
  );
}

export default QcStart;
