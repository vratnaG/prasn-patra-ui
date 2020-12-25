import React, { useState } from "react";
import { qcAddOption, qcState, scrollDivByIdToTop, validateOptions } from "../../utilities/QuizCreateUtils";
import Description from "./Description";
import Evaluation from "./Evaluation";
import { useTranslation } from "react-i18next";
import Heading from "../Heading";
import { useToasts } from "react-toast-notifications/dist/ToastProvider";

function OptionList(props) {
  return (
    <div>
      {props.data.map((item, index) => (
        <div onClick={() => props.onEdit(index)}>
          {index != 0 && (
            <div className="li-sep-1">
              <hr />
            </div>
          )}
          <div className="li-body-1" onClick={() => props.onEdit(index)}>
            <div id="btn-round" className="correct">
              <span>{"O " + (index + 1)}</span>
            </div>
            <div className="li-content-1">
              <div className="t4-3">{item.optionDescription.text}</div>
              <div className="t4-4">{"Option " + (index + 1)}</div>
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
function QcQuestion(props) {
  const { t } = useTranslation();
  const {addToast} = useToasts();
  const questionType =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].type;

  function back() {
    //console.log("back to section");
    // if(!validate()) return 
    props.dispatch({
      nav: {
        page: "section",
        sectionId: props.nav.sectionId,
        questionId: "NA",
      },
      prasnPatra: props.prasnPatra,
    });
  }

  function validate(){
    const data = props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ]
    const err = validateOptions(questionType, data)
    if(err && err.error){
        addToast(
          <div>
            {"Error"}
            <div className="t4-4">{err.error}</div>
          </div>,
          {
            appearance: "error",
            autoDismiss: false,
          }
        );
        return false
    }
  return true
  }
  function editOption(optionId) {
    scrollDivByIdToTop('home_tab_panel')

    const newState = qcState(
      "option",
      props.nav.sectionId,
      props.nav.questionId,
      optionId,
      props.prasnPatra
    );
    props.dispatch(newState);
  }

  function addOption() {
    scrollDivByIdToTop('home_tab_panel')
    // window.scroll(0,0);
    //console.log("qd-0", props.prasnPatra);
    const optionId =
      props.prasnPatra.sections[props.nav.sectionId].questions[
        props.nav.questionId
      ].options.length;
    const newPrasnPatra = qcAddOption(
      props.nav.questionId,
      props.nav.sectionId,
      props.prasnPatra
    );
    const newState = qcState(
      "option",
      props.nav.sectionId,
      props.nav.questionId,
      optionId,
      newPrasnPatra
    );
    props.dispatch(newState);
  }

  function updateType(value) {
    const optionsLen =
      props.prasnPatra.sections[props.nav.sectionId].questions[
        props.nav.questionId
      ].length;
    //console.log("sub str", value.substring(0, 6));
    // case1 : mcq -> mcq
    // case2 : mcq -> input // delete all options and place a single option
    if (questionType.endsWith("-mcq") && value.substring(0, 6) == "input-") {
      let r = confirm("Type change will delete all your previous options");
      if (r) {
        // setquestionType(value);
        let data = { ...props.prasnPatra };
        data.sections[props.nav.sectionId].questions[
          props.nav.questionId
        ].options = [];

        props.prasnPatra.sections[props.nav.sectionId].questions[
          props.nav.questionId
        ].type = value;
        const newPrasnPatra = qcAddOption(
          props.nav.questionId,
          props.nav.sectionId,
          props.prasnPatra
        );
        props.dispatch({ nav: props.nav, prasnPatra: newPrasnPatra });
      }
      return;
    }
    // case3 : input -> mcq  // delete all options
    if (value.endsWith("-mcq") && questionType.substring(0, 6) == "input-") {
      let r = confirm("Type change will delete all your previous options");
      if (r) {
        // setquestionType(value);
        props.prasnPatra.sections[props.nav.sectionId].questions[
          props.nav.questionId
        ].type = value;
        props.prasnPatra.sections[props.nav.sectionId].questions[
          props.nav.questionId
        ].options = [];

        props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
      }
      return;
    }
    // setquestionType(currType);
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].type = value;
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }

  function updateQuesDesc(data) {
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].questionDescription = data;
    props.dispatch({
      nav: props.nav,
      prasnPatra: props.prasnPatra,
    });
  }

  function updateAnsDesc(data) {
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].answerDescription = data;
    props.dispatch({
      nav: props.nav,
      prasnPatra: props.prasnPatra,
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
            if(!validate()) return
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
        <div id="ques-desc-page" className="main-content">
          <Heading>Question Description</Heading>
          <Description
            onUpdate={updateQuesDesc}
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].questionDescription
            }
            disabled={props.disabled?true:false}
          />
          <div className="vspace-0" />
          <select
            className="btn-round-1"
            value={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].type
            }
            onChange={(e) => updateType(e.target.value)}
            disabled={props.disabled?true:false}
          >
            <option value="single-select-mcq">single select mcq</option>
            <option value="multi-select-mcq">multi select mcq</option>
            <option value="input-text">text input</option>
            <option value="input-number">number input</option>
          </select>

          <Heading>Options</Heading>
          <OptionList
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].options
            }
            onEdit={editOption}
          />

          {questionType === "input-text" ||
          questionType === "input-number" ? null : (
            <div className="send-right">
              <div
                id="pp-btn-icon-primary"
                className="vspace-0"
                onClick={() => addOption()}
                disabled={props.disabled?true:false}
              >
                 <i className="fa fa-plus" />
              </div>
            </div>
          )}
          <Heading>Answer Description</Heading>
          <Description
            onUpdate={updateAnsDesc}
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].answerDescription
            }
            disabled={props.disabled?true:false}
          />
          <Heading>Evaluation Scheme</Heading>
          <Evaluation
            dispatch={props.dispatch}
            nav={props.nav}
            prasnPatra={props.prasnPatra}
            disabled={props.disabled?true:false}
          />
          <Heading>More</Heading>
          <button
            className="btn-round-1 danger"
            onClick={() =>
              props.onDelete(props.nav.questionId, props.nav.sectionId)
            }
            disabled={props.disabled?true:false}
          >
            Delete <i className="fa fa-trash" />
          </button>
        </div>
        <div className="right-content"></div>
      </div>
      <div className="footer-1 nav">
        <div className="breadcrumb flat">
          <div onClick={() => backToStart()}>Start</div>
          <div onClick={() => back()}>Section {props.nav.sectionId + 1}</div>
          <div className="active">Question {props.nav.questionId + 1}</div>
        </div>
      </div>
    </div>
  );
}

export default QcQuestion;
