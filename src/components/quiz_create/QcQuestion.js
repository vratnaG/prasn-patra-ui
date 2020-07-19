import React from "react";

function QcQuestion(props) {
  let question = {
    id: "",
    type: "single-select-mcq",
    questionDescription: {
      text: "",
      attachments: [],
    },
    options: [],
    answerDescription: [],
    evaluationScheme: {
      negMarkFraction: 0,
      partialScore: false,
      maxScore: 1,
    },
  };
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
      <button>Add option</button>
    </div>
  );
}

export default QcQuestion;
