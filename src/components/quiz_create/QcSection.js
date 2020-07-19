import React from "react";

function QcSection(props) {
  function onBack() {
    props.dispatch({
      nav: { page: "create_quiz", sectionId: "NA", questionId: "NA" },
      quizdata: props.quizdata,
    });
  }
  function editQuestion(index) {
    props.dispatch({
      nav: {
        page: "add_question",
        sectionId: props.nav.sectionId,
        questionId: index,
      },
      quizdata: props.quizdata,
    });
  }

  function numOfques() {
    var count = 0;

    for (var i = 0; i < props.quizdata.quiz.sections.length; i++) {
      count +=
        props.quizdata.quiz.sections[props.nav.sectionId].questions.length;
      console.log("count", count);
    }
    return count;
  }

  return (
    <div>
      <button onClick={() => onBack()}>Done</button>
      Section {props.nav.sectionId + 1}
      <button onClick={() => props.onDelete(props.nav.sectionId)}>
        Delete
      </button>
      <hr></hr>
      {props.quizdata.quiz.sections[props.nav.sectionId].questions.map(
        (item, index) => (
          <div>
            {"question " + (index + 1)}{" "}
            <button onClick={() => editQuestion(index)}>Edit</button>
            <button
              onClick={() => props.deleteQuestion(index, props.nav.sectionId)}
            >
              Delete
            </button>
          </div>
        )
      )}
      <button
        onClick={() =>
          props.dispatch({
            nav: {
              page: "add_question",
              sectionId: props.nav.sectionId,
              questionId: numOfques(),
            },
            quizdata: props.quizdata,
          })
        }
      >
        add question
      </button>
    </div>
  );
}

export default QcSection;
