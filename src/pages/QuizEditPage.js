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
  prasnPatra: {
    id: null,
    type: "quiz",
    language: "English",
    logo: "http://picsum.photos/150",
    title: "",
    subTitle: "",
    sections: [],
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
};

function QuizEditPage() {
  const userProfile = useContext(UserContext);
  const [state, dispatch] = useReducer(reducer, initialState);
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
    const quizUrl = baseUrl + "/prasn-patra/" + id
    const publishUrl = baseUrl + "/prasn-patra/" + id + "/publish/"
    const tagUrl = baseUrl + "/quizbank/" + id + "/tags"

    if (action.type == "upload") {
      fetch(quizUrl, {
        method: "PUT",
        body: JSON.stringify(state.prasnPatra),
      })
        .then((response) => response.json())
        .then((data) => addToast("synced", {
          appearance: 'success',
          autoDismiss: true,
        }));
    }
    if (action.type == "publish") {
      fetch(publishUrl, {
        method: "POST",
        body: JSON.stringify(state.prasnPatra),
      })
        .then((response) => response.json())
        .then((data) => addToast("publish", {
          appearance: 'success',
          autoDismiss: true,
        }));
    }
    if (action.type === "download") {
      fetch(quizUrl)
        .then((response) => response.json())
        .then((data) => dispatch({ nav: nav, prasnPatra: data }));
    }
  }

  function deleteSection(sectionId) {
    var del = confirm("Are you sure want to delete section " + sectionId)
    if (!del) return;
    dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      prasnPatra: qcDeleteSection(sectionId, state.prasnPatra),
    });
  }

  function deleteQuestion(index) {
    var del = confirm("Are you sure want to delete question " + index)
    if (!del) return;

    const prasnPatra = qcDeleteQuestion(
      index,
      state.nav.sectionId,
      state.prasnPatra
    );
    let nav = state.nav
    nav.page = "section"
    dispatch({ nav: state.nav, prasnPatra: prasnPatra });
  }

  function deleteOption(index) {
    var del = confirm("Are you sure want to delete option " + index)
    if (!del) return;

    const prasnPatra = qcDeleteOption(
      state.nav.optionId,
      state.nav.questionId,
      state.nav.sectionId,
      state.prasnPatra
    );
    let nav = state.nav
    nav.page = "question"
    dispatch({ nav: nav, prasnPatra: prasnPatra });
  }
  console.log("redux", state);
  return (
    <div className="page-container">
      {state.nav.page == "quiz" && (
        <QcStart
          dispatch={dispatch}
          nav={state.nav}
          prasnPatra={state.prasnPatra}
          onDeleteSection={deleteSection}
          syncQuiz={syncQuiz}
          disabled={state.prasnPatra.published}
        />
      )}
      {state.nav.page == "section" && (
        <QcSection
          dispatch={dispatch}
          nav={state.nav}
          prasnPatra={state.prasnPatra}
          onDelete={deleteSection}
          deleteQuestion={deleteQuestion}
          syncQuiz={syncQuiz}
          disabled={state.prasnPatra.published}
        />
      )}
      {state.nav.page == "question" && (
        <QcQuestion
          dispatch={dispatch}
          nav={state.nav}
          prasnPatra={state.prasnPatra}
          onDelete={deleteQuestion}
          deleteOption={deleteOption}
          syncQuiz={syncQuiz}
          disabled={state.prasnPatra.published}
        />
      )}
      {state.nav.page == "option" && (
        <QcOption
          dispatch={dispatch}
          nav={state.nav}
          prasnPatra={state.prasnPatra}
          onDelete={deleteOption}
          syncQuiz={syncQuiz}
          disabled={state.prasnPatra.published}
        />
      )}
      {state.nav.page == "publish" && (
        <Publish
          dispatch={dispatch}
          nav={state.nav}
          prasnPatra={state.prasnPatra}
          syncQuiz={syncQuiz}
          disabled={state.prasnPatra.published}
        />
      )}

      {/* <div className="vspace-1" />
      <button className="btn-round-1" onClick={() => syncQuiz({type: "upload"}, state.prasnPatra.id)}>
        {state.prasnPatra.published ? "Publish" : "Save as draft"}
      </button> */}
    </div>
  );
}

export default QuizEditPage;
