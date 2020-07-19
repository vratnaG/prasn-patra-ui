import React, { useReducer, useEffect } from "react";
import mocquiz from "../mocs/quizsample.json";
// Page1 from "./Page1";
//import Page2 from "./Page2";
import QcStart from "./quiz_create/QcStart";
import QcSection from "./quiz_create/QcSection";
import QcQuestion from "./quiz_create/QcQuestion";
import { qcDeleteQuestion, qcDeleteSection } from "./Qcutils";
import QcOption from "./quiz_create/QcOption";

const initialState = {
  nav: {
    page: "home",
    sectionId: "NA",
    questionId: "NA",
  },
  quizdata: {
    id: null,
    quiz: mocquiz.quiz,
    published: false,
    expire: null,
    scheduledResult: null,
  },
};

const reducer = (state, action) => {
  console.log("dispatch called");
  console.log(action);
  return action;
  //   switch (action.nav.page) {
  //     case "create_quiz":
  //       return {
  //         nav: action.nav,
  //         quizdata: state.quizdata,
  //       };
  //     case "add_section":
  //       return {
  //         nav: action.nav,
  //         quizdata: action.quizdata,
  //       };
  //     case "add_question":
  //       return {
  //         nav: action.nav,
  //         quizdata: action.quizdata,
  //       };
  //     default:
  //       return {
  //         nav: { page: "home", sectionId: "NA", questionId: "NA" },
  //         quizdata: state.quizdata,
  //       };
  //   }
};

function ReduxPage() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {}, [state]);

  function deleteSection(sectionId) {
    dispatch({
      nav: { page: "create_quiz", sectionId: "NA", questionId: "NA" },
      quizdata: qcDeleteSection(sectionId, state.quizdata),
    });
  }
  function deleteQuestion(questionId, sectionId) {
    const newquizdata = qcDeleteQuestion(questionId, sectionId, state.quizdata);
    dispatch({
      nav: { page: "add_section", sectionId: sectionId, questionId: "NA" },
      quizdata: newquizdata,
    });
  }
  console.log("redux", state);
  return (
    <div>
      {state.nav.page == "home" && (
        <button
          onClick={() =>
            dispatch({
              nav: { page: "create_quiz", sectionId: "NA", questionId: "NA" },
              quizdata: initialState.quizdata,
            })
          }
        >
          create quiz
        </button>
      )}
      {state.nav.page == "create_quiz" && (
        <QcStart
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDeleteSection={deleteSection}
        />
        // <button onClick={() => dispatch({ type: "PAGE_ONE" })}>one</button>
      )}
      {state.nav.page == "add_section" && (
        <QcSection
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteSection}
        />
        // <button onClick={() => dispatch({ type: "PAGE_TWO" })}>two</button>
      )}
      {state.nav.page == "add_question" && (
        <QcQuestion
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteQuestion}
        />
        // <button onClick={() => dispatch({ type: "PAGE_TWO" })}>two</button>
      )}
      {state.nav.page == "option" && (
        <QcOption
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteQuestion}
        />
        // <button onClick={() => dispatch({ type: "PAGE_TWO" })}>two</button>
      )}
    </div>
  );
}

export default ReduxPage;
