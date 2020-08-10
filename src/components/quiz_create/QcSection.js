import React, {useState} from "react";
import { qcAddQuestion, qcDeleteQuestion } from "../Qcutils";
import Description from "./Description";
function QcSection(props) {
  
  function back() {
    props.dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      quizdata: props.quizdata,
    });
  }

  function editQuestion(index) {
    props.dispatch({
      nav: {
        page: "question",
        sectionId: props.nav.sectionId,
        questionId: index,
      },
      quizdata: props.quizdata,
    });
  }

  function updateSecDesc(data){
    props.quizdata.quiz.sections[props.nav.sectionId].description = data
    props.dispatch({
      nav: props.nav,
      quizdata: props.quizdata
    })
  }

  function addQuestion(sectionId){
    console.log("section", sectionId)
    props.dispatch({
      nav: {
        page: "question",
        sectionId: sectionId,
        questionId: props.quizdata.quiz.sections[sectionId].questions.length,
      },
      quizdata: qcAddQuestion(sectionId, props.quizdata)
    })

  }

  return (
    <div>
      <div className="top">
        <button onClick={() => back()}>
          <i class="fa fa-chevron-left" />
        </button>
        <button >
          Section {props.nav.sectionId + 1} 
        </button>
        <button
          onClick={() =>
            props.onDelete(props.nav.sectionId)
          }
        >
          <i class="fa fa-trash" />
        </button>
      </div>
      <hr></hr>
      <Description 
      onUpdate ={updateSecDesc}
      data={props.quizdata.quiz.sections[props.nav.sectionId].description}/>
      <hr></hr>
      {props.quizdata.quiz.sections[props.nav.sectionId].questions.map(
        (item, index) => (
          <div>
            {"question " + (index + 1)}{" "}
            <button onClick={() => editQuestion(index)}>Edit</button>
            <button
              onClick={() => props.deleteQuestion(index)}
            >
              Delete
            </button>
          </div>
        )
      )}
      <button
        onClick={() =>
          addQuestion(props.nav.sectionId)
        }
      >
        add question
      </button>
    </div>
  );
}

export default QcSection;
