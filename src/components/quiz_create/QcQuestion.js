import React, { useState } from "react";
import { qcAddOption, qcState } from "../Qcutils";
import Description from "./Description";
import "../../styles/popup.css";
import "../../styles/qc.css";
import Attachment from "./Attachment";
import Evaluation from "./Evaluation";
function QcQuestion(props) {
  function back() {
    console.log("back to section");
    props.dispatch({
      nav: {
        page: "section",
        sectionId: props.nav.sectionId,
        questionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }

  function editOption(optionId) {
    const newState = qcState(
      "option",
      props.nav.sectionId,
      props.nav.questionId,
      optionId,
      props.quizdata
    );
    props.dispatch(newState);
  }

  function addOption() {
    console.log("qd-0", props.quizdata);
    const optionId =
      props.quizdata.quiz.sections[props.nav.sectionId].questions[
        props.nav.questionId
      ].options.length;
    const newquizdata = qcAddOption(
      props.nav.questionId,
      props.nav.sectionId,
      props.quizdata
    );
    const newState = qcState(
      "option",
      props.nav.sectionId,
      props.nav.questionId,
      optionId,
      newquizdata
    );
    props.dispatch(newState);
  }

  function updateType(value) {
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].type = value;
    const newState = qcState(
      props.nav.page,
      props.nav.sectionId,
      props.nav.questionId,
      props.nav.optionId,
      props.quizdata
    );
    props.dispatch(newState);
  }
  function updateQuesDesc(data) {
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].questionDescription = data;
    props.dispatch({
      nav: props.nav,
      quizdata: props.quizdata,
    });
  }

  function updateAnsDesc(data) {
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].answerDescription = data;
    props.dispatch({
      nav: props.nav,
      quizdata: props.quizdata,
    });
  }
  return (
    <div>
      <div className="top">
        <button onClick={() => back()}>
          <i class="fa fa-chevron-left" />
        </button>
        <button >
          <span onClick={() => back()}> Section {props.nav.sectionId + 1}</span> <i class="fa fa-angle-right" /> Question {props.nav.questionId + 1}
        </button>
        <button
          onClick={() =>
            props.onDelete(props.nav.questionId, props.nav.sectionId)
          }
        >
          <i class="fa fa-trash" />
        </button>
      </div>
      <hr/>
      <select
        value={
          props.quizdata.quiz.sections[props.nav.sectionId].questions[
            props.nav.questionId
          ].type
        }
        onChange={(e) => updateType(e.target.value)}
      >
        <option value="single-select-mcq">single-select-mcq</option>
        <option value="multi-select-mcq">multi-select-mcq</option>
        <option value="input-text">input-text</option>
        <option value="input-number">input-number</option>
      </select>
      <Description
        onUpdate={updateQuesDesc}
        data={
          props.quizdata.quiz.sections[props.nav.sectionId].questions[
            props.nav.questionId
          ].questionDescription
        }
      />
      <hr></hr>
      {props.quizdata.quiz.sections[props.nav.sectionId].questions[
        props.nav.questionId
      ].options.map((item, index) => (
        <div>
          {"Option " + (index + 1)}{" "}
          <button onClick={() => editOption(index)}>Edit</button>
          <button
            onClick={() =>
              props.deleteOption(
                index,
                props.nav.questionId,
                props.nav.sectionId
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
      <button onClick={() => addOption()}>Add option</button>
      <hr />
      Answer Description
      <Description
        onUpdate={updateAnsDesc}
        data={
          props.quizdata.quiz.sections[props.nav.sectionId].questions[
            props.nav.questionId
          ].answerDescription
        }
      />
      <hr />
      Evaluation Scheme
      <Evaluation
        dispatch={props.dispatch}
        nav={props.nav}
        quizdata={props.quizdata}
      ></Evaluation>
    </div>
  );
}

export default QcQuestion;
