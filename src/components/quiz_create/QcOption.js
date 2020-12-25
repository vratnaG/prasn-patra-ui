import React, { useState } from "react";
import { qcState, validateOption } from "../../utilities/QuizCreateUtils";
import Description from "./Description";
import Attachment from "./Attachment";
import Heading from "../Heading";
import { useToasts } from "react-toast-notifications/dist/ToastProvider";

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
  const {addToast, removeToast} = useToasts();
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

  function backToSection() {
    props.nav.page = "section";
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }
  function backToStart() {
    props.nav.page = "quiz";
    props.dispatch({ nav: props.nav, prasnPatra: props.prasnPatra });
  }
  function validate(){
    const data = props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].options[props.nav.optionId]
    const err = validateOption(quesType, data)
    if(err && err.error){
        addToast(
          <div>
            {"Error"}
            <div className="t4-4">{err.error}</div>
          </div>,
          {
            appearance: "error",
            autoDismiss: 8000,
          },
        );
        return false
    }
  return true
  }

  return (
    <div disabled={true}>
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
        <div className="main-content">
          <Heading>Option Description</Heading>
          {(quesType === "single-select-mcq" || quesType === "multi-select-mcq") && <Description
            onUpdate={updateOptionDesc}
            data={
              props.prasnPatra.sections[props.nav.sectionId].questions[
                props.nav.questionId
              ].options[props.nav.optionId].optionDescription
            }
            disabled={props.disabled?true:false}
          />}
          <div className="vspace-0" />
          {quesType === "single-select-mcq" && (
            <div className="">
              <label htmlFor="is-correct-ans" className="t4-2">
                Correct Answer{" "}
              </label>

              <input
                id="is-correct-ans"
                type="checkbox"
                onChange={(e) =>
                  e.target.checked
                    ? updateCorrectAns("yes")
                    : updateCorrectAns("no")
                }
                checked={corrtAns == "yes"}
                disabled={props.disabled?true:false}
              />
            </div>
          )}
          {quesType === "multi-select-mcq" && (
            <div className="">
              <label htmlFor="is-correct-ans" className="t4-2">
                Correct Answer{" "}
              </label>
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
                disabled={props.disabled?true:false}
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
                disabled={props.disabled?true:false}
              />
            </div>
          )}
          {quesType === "input-text" ||
          quesType === "input-number" ? null : (
            <div className="send-right">
              <div
                id="pp-btn-secondary"
                className="vspace-0"
                onClick={()=>props.addOption()}
                disabled={props.disabled?true:false}
              >
                 Add More
              </div>
            </div>
          )}
          <Heading>More</Heading>
          {(quesType=='single-select-mcq'||quesType=='multi-select-mcq') &&<button
            className="btn-round-1 danger"
            onClick={() =>
              props.onDelete(props.nav.questionId, props.nav.sectionId)
            }
            disabled={props.disabled?true:false}
          >
            Delete <i className="fa fa-trash" />
          </button>}
        </div>
        <div className="right-content"></div>
      </div>
      <div className="footer-1 nav">
      <div className="breadcrumb flat">
            <div onClick={() => backToStart()}>Start</div>
            <div onClick={() => backToSection()}>
              Section {props.nav.sectionId + 1}
            </div>
            <div onClick={() => back()}>
              {" "}
              Question {props.nav.questionId + 1}
            </div>
            <div className="active"> Option {props.nav.optionId + 1}</div>
          </div>
      </div>
    </div>
  );
}
