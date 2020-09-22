import React, { useReducer, useState, useEffect, useContext } from "react";
import QcStart from "../components/quiz_create/QcStart";
import QcSection from "../components/quiz_create/QcSection";
import QcQuestion from "../components/quiz_create/QcQuestion";
import { qcDeleteQuestion, qcDeleteSection, qcDeleteOption } from "../utilities/QuizCreateUtils";
import QcOption from "../components/quiz_create/QcOption";
import Publish from "../components/quiz_create/Publish";
import CONF from "../config.json";
import { useParams } from "react-router-dom";
import { UserContext } from "../routes";
import { useToasts } from 'react-toast-notifications'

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
      language: "English",
      logo: "http://picsum.photos/150",
      title: "",
      subTitle: "",
      sections: []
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

function QuizEditPage() {
  const userProfile = useContext(UserContext);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [instruction, setInstruction] = useState(description);
  const [tags, setTags] = useState({ tags: [] });
  let { quizId } = useParams();
  const { addToast } = useToasts();

  useEffect(() => {
    const nav = {
      page: "quiz",
      sectionId: "NA",
      questionId: "NA",
      optionId: "NA",
    }
    syncQuiz({ type: "download" }, quizId, nav);
  }, []);

  function syncQuiz(action, id, nav = state.nav) {
    console.log("syncing.....");
    const baseUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId
    const quizUrl = baseUrl + "/quizbank/" + id
    const instrUrl = baseUrl + "/quizbank/" + id + "/instructions"
    const tagUrl = baseUrl + "/quizbank/" + id + "/tags"

    if (action.type == "upload") {
      fetch(quizUrl, {
        method: "PUT",
        body: JSON.stringify(state.quizdata),
      })
        .then((response) => response.json())
        .then((data) => addToast("synced", {
          appearance: 'success',
          autoDismiss: true,
        }));

      fetch(instrUrl, {
        method: "PUT",
        body: JSON.stringify(instruction),
      })
        .then((response) => response.json())
        .then((data) => console.log("synced: ", data));

      fetch(tagUrl, {
        method: "PUT",
        body: JSON.stringify(tags),
      })
        .then((response) => response.json())
        .then((data) => console.log("synced: ", data));
    }

    if (action.type === "download") {
      fetch(instrUrl)
        .then((response) => response.json())
        .then((data) => setInstruction(data));
      fetch(tagUrl)
        .then((response) => response.json())
        .then((data) => setTags(data));
      fetch(quizUrl)
        .then((response) => response.json())
        .then((data) => dispatch({ nav: nav, quizdata: data }));
    }
  }

  function deleteSection(sectionId) {
    var del = confirm("Are you sure want to delete section " + sectionId)
    if (!del) return;
    dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      quizdata: qcDeleteSection(sectionId, state.quizdata),
    });
  }

  function deleteQuestion(index) {
    var del = confirm("Are you sure want to delete question " + index)
    if (!del) return;

    const quizdata = qcDeleteQuestion(
      index,
      state.nav.sectionId,
      state.quizdata
    );
    let nav = state.nav
    nav.page = "section"
    dispatch({ nav: state.nav, quizdata: quizdata });
  }

  function deleteOption(index) {
    var del = confirm("Are you sure want to delete option " + index)
    if (!del) return;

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
    <div className="page-container">
      {state.nav.page == "quiz" && (
        <QcStart
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDeleteSection={deleteSection}
          syncQuiz={syncQuiz}
        />
      )}
      {state.nav.page == "section" && (
        <QcSection
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteSection}
          deleteQuestion={deleteQuestion}
          syncQuiz={syncQuiz}
        />
      )}
      {state.nav.page == "question" && (
        <QcQuestion
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteQuestion}
          deleteOption={deleteOption}
          syncQuiz={syncQuiz}
        />
      )}
      {state.nav.page == "option" && (
        <QcOption
          dispatch={dispatch}
          nav={state.nav}
          quizdata={state.quizdata}
          onDelete={deleteOption}
          syncQuiz={syncQuiz}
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
      {/* <div className="vspace-1" />
      <button className="btn-round-1" onClick={() => syncQuiz({type: "upload"}, state.quizdata.id)}>
        {state.quizdata.published ? "Publish" : "Save as draft"}
      </button> */}
    </div>
  );
}

export default QuizEditPage;
