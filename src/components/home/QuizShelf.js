import React, { useEffect, useReducer, useState, useContext } from "react";
import QuizDisplayCardShelf from "./QuizDisplayCardShelf";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { UserContext } from "../../PrasnPatraRoutes";
import {authFetch} from "../../authProvider.tsx"
function QuizListContainer(props) {
  ////console.log("del", props.data);
  return props.data.length ? (
    props.data.map((quizCard) => (
      <QuizDisplayCardShelf data={quizCard} delQuiz={props.delQuiz} />
    ))
  ) : (
    <div className="center-v-w100">
      <div>{"Click on discover to explore and add question paper"}</div>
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

function QuizShelf() {
  const userProfile = useContext(UserContext)
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [showmore, setShowMore] = useState(false);
  const [skip, setSkip] = useState(0);
  const _limit = CONF.itemPerPage;

  function setLimit() {
    setSkip(skip + _limit);
  }
  function removeItem(Id) {
    const data = state.data.filter((data) => Id != data.id);
    dispatch({ type: "FETCH_SUCCESS", payload: data });
  }
  useEffect(() => {
    //console.log("quiz_shelf:", state);
    const shelfUrl = `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra-shelf/?skip=${skip}&limit=${_limit}`;
    authFetch(shelfUrl)
    .then(r=>r.json())
    .then(r =>{
      r.length < _limit ? setShowMore(false) : setShowMore(true);
      dispatch({
        type: "FETCH_SUCCESS",
        payload: [...state.data, ...r],
      });
    })
    // axios
    //   .get(shelfUrl)
    //   .then((response) => {
    //     response.data.length < _limit ? setShowMore(false) : null;
    //     dispatch({
    //       type: "FETCH_SUCCESS",
    //       payload: [...state.data, ...response.data],
    //     });
    //   })
    //   .catch((error) => {
    //     dispatch({ type: "FETCH_ERROR" });
    //   });
  }, [skip]);

  function delFromQuizshelf(quesId,  title) {
    if (!confirm(`Are you sure you want to delete \n ${title}::${quesId}`)) return;

    const shelfUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.userId +
      "/prasn-patra-shelf/" +
      quesId +
      "/";
    authFetch(shelfUrl, {method: "DELETE"})
      .then((res) => {
        removeItem(quesId);
        ////console.log(res.status);
        //setReload(!reload);
        // alert(JSON.stringify(res.data));
      })
      .catch((err) => {
        ////console.log(err);
        alert(JSON.stringify(err));
      });
  }

  return state.loading ? (
    <div className="quiz-item-loading-container">
      <Loading />
    </div>
  ) : (
    <div className="home_tab_panel">
        <QuizListContainer data={state.data} delQuiz={delFromQuizshelf} />
      <div className="vspace-1"></div>
      <div className="center-h-1" style={{width: "100%"}}>
        {showmore && <button onClick={() => setLimit()}>Show more</button>}
      </div>
    </div>
  );
}

export default QuizShelf;
