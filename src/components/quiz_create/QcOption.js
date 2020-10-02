import React, { useState } from "react";
import { qcState } from "../../utilities/QuizCreateUtils";
import Description from "./Description";
import Attachment from "./Attachment";

const style = {
  position: "fixed",
  width: "90%",
  height: "200px",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  backgroundColor: "red",
};
export default function QcOption(props) {
  const quesType =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].type;
  const corrtAns =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId].correctAnswer;

  function back() {
    let nav = { ...props.nav };
    nav.page = "question";

    props.dispatch({ nav: nav, prasnPatra: props.prasnPatra });
  }

  function updateCorrectAns(value) {
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId].correctAnswer = value;
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }
  function updateOptionDesc(value) {
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId].optionDescription = value;
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }

  function backToSection(value) {
    props.nav.page = "section"
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }

  return (
    <div disabled={true}>
      <div className="nav header-1">
        <button onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <div className="flex-raster-1">
          <button onClick={() => backToSection()}>
            Section {props.nav.sectionId + 1} {"  "} <i className="fa fa-angle-right" />
          </button>
          <button className="" onClick={() => back()}>
            Question {props.nav.questionId + 1} {"  "} <i className="fa fa-angle-right" />
          </button>
          <button>Option {props.nav.optionId + 1}</button>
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
          <div className="display-t4-1">Option Description</div>
          <Description
            onUpdate={updateOptionDesc}
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].options[props.nav.optionId].optionDescription
            }
          />
          <div className="vspace-0" />
          {quesType === "single-select-mcq" && (
            <div className="">
              <label htmlFor="is-correct-ans" className="t4-2">Correct Answer </label>

              <input
                id="is-correct-ans"
                type="checkbox"
                onChange={(e) =>
                  e.target.checked
                    ? updateCorrectAns("yes")
                    : updateCorrectAns("no")
                }
                checked={corrtAns == "yes"}
              />
            </div>
          )}
          {quesType === "multi-select-mcq" && (
            <div className="">
              <label htmlFor="is-correct-ans" className="t4-2">Correct Answer </label>
              <input
                id="is-correct-ans"
                type="checkbox"
                onChange={(e) =>
                  e.target.checked
                    ? updateCorrectAns("yes")
                    : updateCorrectAns("no")
                }
                checked={corrtAns == "yes"}
              />

            </div>
          )}
          {quesType === "input-text" && (
            <div className="">
              <span className="t4-2">Correct Answer </span>
              <input
                type="text"
                value={corrtAns}
                onChange={(e) => updateCorrectAns(e.target.value)}
              />
            </div>
          )}
          {quesType === "input-number" && (
            <div className="">
              <span className="t4-2">Correct Answer </span>
              <input
                type="number"
                value={corrtAns}
                onChange={(e) => updateCorrectAns(e.target.value)}
              />
            </div>
          )}
          <div className="vspace-1"></div>
          <button className="btn-round-1 danger" onClick={() => props.onDelete(props.nav.questionId, props.nav.sectionId)}>remove</button>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}
