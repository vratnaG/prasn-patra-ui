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
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].type;
  const corrtAns =
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId].correctAnswer;

  function back() {
    let nav = { ...props.nav };
    nav.page = "question";

    props.dispatch({ nav: nav, quizdata: props.quizdata });
  }

  function updateCorrectAns(value) {
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId].correctAnswer = value;
    props.dispatch({ nav: props.nav, quizdata: props.quizdata });
  }
  function updateOptionDesc(value) {
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId].optionDescription = value;
    props.dispatch({ nav: props.nav, quizdata: props.quizdata });
  }

  function backToSection(value) {
    props.nav.page = "section"
    props.dispatch({ nav: props.nav, quizdata: props.quizdata });
  }

  return (
    <div disabled={true}>
      <div className="nav header-1">
        <button onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <button>
          <span onClick={() => backToSection()}> Section {props.nav.sectionId + 1}</span>
          <i className="fa fa-angle-right" />{" "}
          <span onClick={() => back()}>
            Question {props.nav.questionId + 1}
          </span>
          <i className="fa fa-angle-right" /> Option {props.nav.optionId + 1}
        </button>

        <button
          className="btn-circle-1"
          onClick={() =>
            props.onDelete(props.nav.questionId, props.nav.sectionId)
          }
        >
          <i className="fa fa-trash" />
        </button>
      </div>

      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="display-t4-1">Option Description</div>
          <Description
            onUpdate={updateOptionDesc}
            data={
              props.quizdata.quiz.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].options[props.nav.optionId].optionDescription
            }
          />
          <div className="vspace-0" />
          {quesType === "single-select-mcq" && (
            <div className="nav">
              <span className="t4-2">Correct Answer </span>
              <input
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
            <div className="nav">
              <span className="t4-2">Correct Answer </span>
              <input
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
            <div className="nav">
              <span className="t4-2">Correct Answer </span>
              <input
                type="text"
                value={corrtAns}
                onChange={(e) => updateCorrectAns(e.target.value)}
              />
            </div>
          )}
          {quesType === "input-number" && (
            <div className="nav">
              <span className="t4-2">Correct Answer </span>
              <input
                type="number"
                value={corrtAns}
                onChange={(e) => updateCorrectAns(e.target.value)}
              />
            </div>
          )}
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}
