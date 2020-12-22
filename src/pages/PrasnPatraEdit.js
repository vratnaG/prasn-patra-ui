import React, { useReducer, useState, useEffect, useContext } from "react";
import QcStart from "../components/quiz_create/QcStart";
import QcSection from "../components/quiz_create/QcSection";
import QcQuestion from "../components/quiz_create/QcQuestion";
import { qcDeleteQuestion, qcDeleteSection, qcDeleteOption, qcAddOption, qcState } from "../utilities/QuizCreateUtils";
import QcOption from "../components/quiz_create/QcOption";
import Publish from "../components/quiz_create/Publish";
import CONF from "../config.json";
import { useParams } from "react-router-dom";
import { UserContext } from "../PrasnPatraRoutes";
import { useToasts } from 'react-toast-notifications'
import axios from "axios";
import {authFetch} from '../authProvider.tsx'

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
    category: "",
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
  //console.log("dispatch called");
  //console.log(action);
  return action;
};

function QuizEditPage() {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const [state, dispatch] = useReducer(reducer, initialState);
  let { ppId } = useParams();
  const { addToast } = useToasts();

  useEffect(() => {
    const nav = {
      page: "quiz",
      sectionId: "NA",
      questionId: "NA",
      optionId: "NA",
    }
    syncQuiz({ type: "download" }, ppId, nav);
  }, []);

  function syncQuiz(action, id, nav = state.nav) {
    //console.log("syncing.....");
    const baseUrl = CONF.baseUrl + "user/" + userProfile.userId
    const quizUrl = baseUrl + "/prasn-patra/" + id
    const publishUrl = baseUrl + "/prasn-patra/" + id + "/publish/"
    const tagUrl = baseUrl + "/quizbank/" + id + "/tags"

    if (action.type == "upload") {
      authFetch(quizUrl, {method: "PUT", body: JSON.stringify(state.prasnPatra)})
        .then((res) => {
          res.status==200? addToast("synced", {
          appearance: 'success',
          autoDismiss: true,
        }): res.text().then(text => addToast(text, {
          appearance: 'error',
          autoDismiss: true,
        }))})
        .catch((err) => { alert(JSON.stringify(err)) });
    }
    if (action.type == "publish") {
      authFetch(publishUrl, {method: "POST", body: JSON.stringify(state.prasnPatra)})
      .then((res) => {
        res.status==200? addToast("synced", {
        appearance: 'success',
        autoDismiss: true,
      }): res.text().then(text => addToast(text, {
        appearance: 'error',
        autoDismiss: true,
      }))})
        .catch((err) => { alert(JSON.stringify(err)) });;
    }
    if (action.type === "download") {
      authFetch(quizUrl)
        .then(res=>res.json())
        .then((data) => dispatch({ nav: nav, prasnPatra: data }))
        .catch((err) => { alert(JSON.stringify(err)) });
    }
  }

  function deleteSection(sectionId) {
    var del = confirm("Are you sure want to delete section " + (sectionId + 1))
    if (!del) return;
    dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      prasnPatra: qcDeleteSection(sectionId, state.prasnPatra),
    });
  }

  function deleteQuestion(index) {
    var del = confirm("Are you sure want to delete question " + (index + 1))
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
  //console.log("redux", state);
  function addOption() {
    window.scroll(0,0);
    //console.log("qd-0", props.prasnPatra);
    const optionId =
      state.prasnPatra.sections[state.nav.sectionId].questions[
        state.nav.questionId
      ].options.length;
    const newPrasnPatra = qcAddOption(
      state.nav.questionId,
      state.nav.sectionId,
      state.prasnPatra
    );
    
    const newState = qcState(
      "option",
      state.nav.sectionId,
      state.nav.questionId,
      optionId,
      newPrasnPatra
    );
    dispatch(newState);
  }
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
          addOption={addOption}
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
    </div>
  );
}

export default QuizEditPage;
