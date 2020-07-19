import React from "react";
import { qcAddOption, qcState } from "../Qcutils";
import Description from "./Description";

function QcQuestion(props) {
  function back() {
    console.log("back to section");
    props.dispatch({
      nav: {
        page: "add_section",
        sectionId: props.nav.sectionId,
        questionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }
function editOption(optionId){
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
    const newquizdata = qcAddOption(
      props.nav.questionId,
      props.nav.sectionId,
      props.quizdata
    );
    const newState = qcState(
      "option",
      props.nav.sectionId,
      props.nav.questionId,
      props.quizdata.quiz.sections[props.nav.sectionId].questions[
        props.nav.questionId
      ].options.length,
      newquizdata
    );
    props.dispatch(newState);
  }

  return (
    <div>
      <button onClick={() => back()}>Done</button>
      Section {props.nav.sectionId + 1} {" > Question"}{" "}
      {props.nav.questionId + 1}
      <button
        onClick={() =>
          props.onDelete(props.nav.questionId, props.nav.sectionId)
        }
      >
        Delete
      </button>
      <hr></hr>
      <Description data={props.quizdata.quiz.sections[props.nav.sectionId].questions[props.nav.questionId].questionDescription}/>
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
    </div>
  );
}

export default QcQuestion;
