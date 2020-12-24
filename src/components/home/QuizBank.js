import React, { useState, useEffect, useReducer, useContext } from "react";
import { useHistory } from "react-router-dom";
import QuizDisplayCardBank from "./QuizDisplayCardBank";
import CONF from "../../config.json";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { UserContext } from "../../PrasnPatraRoutes";
import { authFetch } from "../../authProvider.tsx";

// import QuizFullBody from "./QuizFullBody";

function QuizListContainer(props) {
  //   data.push(...data);
  //   data.push(...data);

  return props.data.length ? (
    props.data.map((quizCard) => (
      <div className="quiz-item-len">
        <QuizDisplayCardBank
          data={quizCard}
          delQuiz={props.delFromQuizshelf}
          cloneCreate={props.cloneCreate}
        />
      </div>
    ))
  ) : (
    <div className="center-v-w100">
      <div>{"Create Your first Question Paper"}</div>
    </div>
  );
}

const initialState = {
  loading: true,
  error: null,
  data: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return { loading: false, data: action.payload, error: null };
    case "FETCH_ERROR":
      return { loading: false, data: [], error: "something went wrong" };
    default:
      state;
  }
};

function QuizBank() {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const [addquizbutton, setAddQuizButton] = useState(false);
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [showmore, setShowMore] = useState(true);
  const [skip, setSkip] = useState(0);
  const _limit = CONF.itemPerPage;
  function setLimit() {
    setSkip(state.data.length);
  }
  function removeItem(Id) {
    const data = state.data.filter((data) => Id != data.id);
    dispatch({ type: "FETCH_SUCCESS", payload: data });
  }

  function cloneCreate(quiz_id) {
    authFetch(
      `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra/${quiz_id}/clone/`,
      { method: "POST" }
    )
      .then((res) => res.json())
      .then((data) => {
        history.push("edit/" + data.id);
        //console.log(data)
      })
      .catch((err) => {
        ////console.log(err);
        alert("ERROR: " + JSON.stringify(err));
      });
  }

  useEffect(() => {
    //console.log("quiz_bank:", state);
    const bankUrl =
      `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra/?skip=${skip}&limit=${_limit}`;
    authFetch(bankUrl)
      .then((res) => res.json())
      .then((data) => {
        dispatch({ type: "FETCH_SUCCESS", payload: [...state.data, ...data] });
        data.length == _limit ? null : setShowMore(false);
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, [skip]);

  function delFromQuizshelf(quesId) {
    if (!confirm("Are you sure you want to delete \n" + quesId)) return;

    const bankUrl =
      CONF.baseUrl + "user/" + userProfile.userId + "/prasn-patra/" + quesId;
    authFetch(bankUrl, { method: "DELETE" })
      .then((res) => {
        removeItem(quesId);
        //setReload(!reload);
        ////console.log(res.status);
        // alert(JSON.stringify(res.data));
      })
      .catch((err) => {
        ////console.log(err);
        alert(JSON.stringify(err));
      });
  }

  function addButtonStatus() {
    setAddQuizButton(!addquizbutton);
  }
  //console.log('data', state);
  return state.loading ? (
    <div className="quiz-item-loading-container">
      <Loading />
    </div>
  ) : (
    <div className="home_tab_panel">
      <div className="center-h-1" style={{width: "100%"}}>
      <button
        id="pp-btn-secondary"
        onClick={() => {
          addButtonStatus(), history.push("/create");
        }}
      >
        {t("create_quiz")} <i className="fa fa-pencil" />
      </button>

      </div>
      <div className="vspace-1"/>
      
      <QuizListContainer
        data={state.data}
        delFromQuizshelf={delFromQuizshelf}
        cloneCreate={cloneCreate}
      />
      
        {showmore && (
          <div className="center-h-1" style={{width: "100%"}}>
            <button onClick={() => setLimit()}>Show more</button>
          </div>
        )}
      {state.error ? state.error : null}
    </div>
  );
}

export default QuizBank;
