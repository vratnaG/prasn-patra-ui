import React, { useState } from "react";
import { qcAddOption, qcState } from "../../utilities/QuizCreateUtils";
import Description from "./Description";
import Evaluation from "./Evaluation";
import { useTranslation } from "react-i18next";

function OptionList(props) {
  return (
    <div >
      {props.data.map((item, index) => (
        <div onClick={() => props.onEdit(index)}>
          {index != 0 && (
            <div className="li-sep-1">
              <hr />
            </div>
          )}
          <div className="li-body-1" onClick={() => props.onEdit(index)}>
            <div className="square-round-1">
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
  const questionType =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].type;

  function back() {
    console.log("back to section");
    props.dispatch({
      nav: {
        page: "section",
        sectionId: props.nav.sectionId,
        questionId: "NA",
      },
      prasnPatra: props.prasnPatra,
    });
  }

  function editOption(optionId) {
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
    console.log("qd-0", props.prasnPatra);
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
    console.log("sub str", value.substring(0, 6));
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

  return (
    <div>
      <div className="nav header-1">
        <button onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <div className="flex-raster-1">
          <button onClick={() => back()}>
            Section {props.nav.sectionId + 1} {"  "} <i className="fa fa-angle-right" />
          </button>
          <button className="">
            Question {props.nav.questionId + 1}
          </button>
        </div>
        <button
          className="btn-round-1"
          onClick={() => { props.syncQuiz({ type: "upload" }, props.prasnPatra.id); back() }}
        >
          save
        </button>
      </div>

      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="display-t4-1">{t("question_description")}</div>
          <Description
            onUpdate={updateQuesDesc}
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].questionDescription
            }
          />

          <div className="display-t4-1">{t("question_type")}</div>
          <select
            className="btn-round-1"
            value={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].type
            }
            onChange={(e) => updateType(e.target.value)}
          >
            <option value="single-select-mcq">{t("single_select_mcq")}</option>
            <option value="multi-select-mcq">{t("multi_select_mcq")}</option>
            <option value="input-text">{t("input_text")}</option>
            <option value="input-number">{t("input_number")}</option>
          </select>

          <div className="display-t4-1">{t("options")}</div>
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
              <button className="btn-round-1 vspace-1" onClick={() => addOption()}>
                Add Option
              </button>
            )}

          <div className="display-t4-1">Answer Description</div>
          <Description
            onUpdate={updateAnsDesc}
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].answerDescription
            }
          />

          <div className="display-t4-1">Evaluation Scheme</div>
          <Evaluation
            dispatch={props.dispatch}
            nav={props.nav}
            prasnPatra={props.prasnPatra}
          />
          <div className="vspace-1"></div>
          <button className="btn-round-1 danger" onClick={() => props.onDelete(props.nav.questionId, props.nav.sectionId)}>remove</button>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}

export default QcQuestion;
