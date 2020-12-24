import React, { useState } from "react";
import {
  qcAddQuestion,
  qcDeleteQuestion,
  scrollDivByIdToTop,
} from "../../utilities/QuizCreateUtils";
import Description from "./Description";
import { useTranslation } from "react-i18next";
import Heading from "../Heading";

function QuestionList(props) {
  return (
    <div>
      {props.data.map((item, index) => (
        <div onClick={() => {props.onEdit(index); scrollDivByIdToTop("ques-desc-page")}}>
          {index != 0 && (
            <div className="li-sep-1">
              <hr />
            </div>
          )}
          <div className="li-body-1">
            <div id="btn-round" className="correct">
              <span>{"Q " + (index + 1)}</span>
            </div>
            <div className="li-content-1">
              <div className="t4-3">{item.questionDescription.text}</div>
              <div className="t4-4">{item.type}</div>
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

function QcSection(props) {
  const { t } = useTranslation();
  function back() {
    props.dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      prasnPatra: props.prasnPatra,
    });
  }

  function editQuestion(index) {
    props.dispatch({
      nav: {
        page: "question",
        sectionId: props.nav.sectionId,
        questionId: index,
      },
      prasnPatra: props.prasnPatra,
    });
  }

  function updateSecDesc(data) {
    props.prasnPatra.sections[props.nav.sectionId].description = data;
    props.dispatch({
      nav: props.nav,
      prasnPatra: props.prasnPatra,
    });
  }

  function addQuestion(sectionId) {
    //console.log("section", sectionId);
    props.dispatch({
      nav: {
        page: "question",
        sectionId: sectionId,
        questionId: props.prasnPatra.sections[sectionId].questions.length,
      },
      prasnPatra: qcAddQuestion(sectionId, props.prasnPatra),
    });
  }
  function backToStart() {
    props.nav.page = "quiz";
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }
  return (
    <div>
      <div id="home_header" className="nav header-1">
        <button onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>

        <div
          id="pp-btn-icon-secondary"
          onClick={() => {
            props.syncQuiz({ type: "upload" }, props.prasnPatra.id);
            back();
          }}
          disabled={props.disabled?true:false}
        >
          <i className="fa fa-save"/>
        </div>
      </div>
      <div id="home_tab_panel" className="content-container">
        <div className="left-content"></div>
        <div id="sec-desc-page" className="main-content">
          <Heading>Section Description</Heading>

          <Description
            onUpdate={updateSecDesc}
            data={props.prasnPatra.sections[props.nav.sectionId].description}
            disabled={props.disabled?true:false}
          />
          <Heading>Questions</Heading>
          <div className="vspace-0" />
          <QuestionList
            data={props.prasnPatra.sections[props.nav.sectionId].questions}
            onEdit={editQuestion}
          />

          <div className="vspace-1" />
          <div className="send-right">
            <div
              id="pp-btn-icon-primary"
              onClick={() => addQuestion(props.nav.sectionId)}
              disabled={props.disabled?true:false}
            >
              <i className="fa fa-plus" />
            </div>
          </div>

          <div className="vspace-1" />
          <Heading>More</Heading>
          <div className="vspace-0" />
          <button
            className="btn-round-1 danger"
            onClick={() => props.onDelete(props.nav.sectionId)}
            disabled={props.disabled?true:false}
          >
            Delete <i className="fa fa-trash" />
          </button>
        </div>
        <div className="right-content"></div>
      </div>
      <div className="footer-1 nav">
        <div className="breadcrumb flat">
          <div onClick={backToStart}>Start</div>
          <div className="active">Section {props.nav.sectionId + 1}</div>
        </div>
      </div>
    </div>
  );
}

export default QcSection;
