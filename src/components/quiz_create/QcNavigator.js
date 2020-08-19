import React, { useReducer, useState, useEffect } from "react";
import QcStart from "./QcStart";
import QcSection from "./QcSection";
import QcQuestion from "./QcQuestion";
import { qcDeleteQuestion, qcDeleteSection, qcDeleteOption } from "../Qcutils";
import QcOption from "./QcOption";
import Publish from "./Publish";
import CONF from "../../config.json";
import Loading from "../Loading"
import { useParams } from "react-router-dom";

const initialState = {
  nav: {
    page: "quiz",
    sectionId: "NA",
    questionId: "NA",
  },
  quizdata: {
    id: null,
    quiz: {
      type: "quiz",
    language : "English",
    logo : "http://picsum.photos/150",
    title : "Quiz Title",
    subTitle : "Sub Title",
    sections : []
    },
    published: false,
    expire: new Date().toISOString(),
    scheduledResult: new Date().toISOString(),
  },
};

const description = {
  text: "Instructions",
  attachments: [],
};

const reducer = (state, action) => {
  console.log("dispatch called");
  console.log(action);
  return action;
  //   switch (action.nav.page) {
  //     case "quiz":
  //       return {
  //         nav: action.nav,
  //         quizdata: state.quizdata,
  //       };
  //     default:
  //       return {
  //         nav: { page: "home", sectionId: "NA", questionId: "NA" },
  //         quizdata: state.quizdata,
  //       };
  //   }
};

function QcNavigator() {
  
  const [state, dispatch] = useReducer(reducer, initialState);
  const [instruction, setInstruction] = useState(description);
  const [tags, setTags] = useState({ tags: ["mcq"] });
  const [loading, setloading] = useState(false);
  let { quizId } = useParams();


  useEffect(() => {
    const nav= {
      page: "quiz",
      sectionId: "NA",
      questionId: "NA",
      optionId: "NA",
    }
    syncQuiz({ type: "download" }, quizId, nav);
  }, []);

  function syncQuiz(action, id, nav=state.nav) {
    console.log("syncing.....");

    if (action.type == "upload") {
      fetch(CONF.basURL + "/quizbank/" + id, {
        method: "PUT",
        body: JSON.stringify(state.quizdata),
      })
        .then((response) => response.json())
        .then((data) => console.log("synced: ", data));

      fetch(CONF.basURL + "/quizbank/" + id + "/instructions", {
        method: "PUT",
        body: JSON.stringify(instruction),
      })
        .then((response) => response.json())
        .then((data) => console.log("synced: ", data));

      fetch(CONF.basURL + "/quizbank/" + id + "/tags", {
        method: "PUT",
        body: JSON.stringify(tags),
      })
        .then((response) => response.json())
        .then((data) => console.log("synced: ", data));
    }

    if (action.type === "download") {
      fetch(CONF.basURL + "/quizbank/" + id + "/instructions")
        .then((response) => response.json())
        .then((data) => setInstruction(data));
      fetch(CONF.basURL + "/quizbank/" + id + "/tags")
        .then((response) => response.json())
        .then((data) => setTags(data));
      fetch(CONF.basURL + "/quizbank/" + id)
        .then((response) => response.json())
        .then((data) => dispatch({ nav: nav, quizdata: data })); 
    }
  }

  function deleteSection(sectionId) {
    dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      quizdata: qcDeleteSection(sectionId, state.quizdata),
    });
  }

  function deleteQuestion(index) {
    const quizdata = qcDeleteQuestion(
      index,
      state.nav.sectionId,
      state.quizdata
    );
    let nav = state.nav
  nav.page = "section"
    dispatch({ nav: state.nav, quizdata: quizdata });
  }
 function deleteOption(index){
  const quizdata = qcDeleteOption(
    index,
    state.nav.questionId,
    state.nav.sectionId,
    state.quizdata
  );
  let nav = state.nav
  nav.page = "question"
  dispatch({ nav: nav, quizdata: quizdata });
 }
  console.log("redux", state);
  return (
    <div>
      {state.nav.page == "quiz" && (
        <QcStart
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDeleteSection={deleteSection}
        />
      )}
      {state.nav.page == "section" && (
        <QcSection
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteSection}
          deleteQuestion={deleteQuestion}
        />
      )}
      {state.nav.page == "question" && (
        <QcQuestion
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteQuestion}
          deleteOption={deleteOption}
        />
      )}
      {state.nav.page == "option" && (
        <QcOption
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteOption}
        />
      )}
      {state.nav.page == "publish" && (
        <Publish
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          instruction={instruction}
          tags={tags.tags}
          setInstruction={setInstruction}
          setTags={setTags}
          syncQuiz={syncQuiz}
        />
      )}
      <div className="vspace-1" />
      <button className="btn-round-1" onClick={() => syncQuiz({type: "upload"}, state.quizdata.id)}>
        {state.quizdata.published ? "Publish" : "Save as draft"}
      </button>
    </div>
  );
}

export default QcNavigator;
