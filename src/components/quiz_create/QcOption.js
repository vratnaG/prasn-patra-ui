import React from "react";
import { qcState } from "../Qcutils";
import Description from "./Description";

export default function QcOption(props) {
  function back() {
    const newState = qcState(
      "add_question",
      props.nav.sectionId,
      props.nav.questionId,
      "NA",
      props.newquizdata
    );
    props.dispatch(newState);
  }
  return (
    <div>
      <button onClick={() => back()}>Done</button>
      Section {props.nav.sectionId + 1} {" > Question"}{" "}
      {props.nav.questionId + 1}
      {" > Option"}
      {props.nav.optionId}
      <button
        onClick={() =>
          props.onDelete(props.nav.questionId, props.nav.sectionId)
        }
      >
        Delete
      </button>
      <hr></hr>
      <Description
        data={
          props.quizdata.quiz.sections[props.nav.sectionId].questions[
            props.nav.questionId
          ].options[props.nav.optionId].optionDescription
        }
      />
    </div>
  );
}
