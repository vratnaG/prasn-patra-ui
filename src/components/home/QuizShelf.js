import React, { useEffect, useReducer, useState, useContext } from "react";
import QuizDisplayCardShelf from "./QuizDisplayCardShelf";
import "../../styles/quizlist.css";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { UserContext } from '../../routes';

function QuizListContainer(props) {
  //console.log("del", props.data);
  return props.data.length ? (
    props.data.map((quizCard) => (
      <div className="quiz-item-len">
        <QuizDisplayCardShelf data={quizCard} delQuiz={props.delQuiz} />
      </div>
    ))
  ) : (
      <div className="center-v-w100"><div>{"Click on discover to explore and add question paper"}</div></div>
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
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [showmore, setShowMore] = useState(true);
  const [skip, setSkip] = useState(0);

  function setLimit() {
    setSkip(skip + 10);
  }
  function removeItem(Id) {
    const data = state.data.filter(data => Id != data.id)
    dispatch({ type: "FETCH_SUCCESS", payload: data });
  }
  useEffect(() => {
    console.log("quiz_shelf:", state);
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/?skip=" + skip + "&limit=10";
    axios
      .get(shelfUrl)
      .then((response) => {
        dispatch({ type: "FETCH_SUCCESS", payload: [...state.data, ...response.data] });
        response.data.length == 10 ? null : setShowMore(false);
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, [skip]);

  function delFromQuizshelf(quesId) {

    if (!confirm("Are you sure you want to delete \n" + quesId)) return;

    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/" + quesId + "/"
    axios
      .delete(shelfUrl)
      .then((res) => {
        removeItem(quesId);
        //console.log(res.status);
        //setReload(!reload);
        // alert(JSON.stringify(res.data));
      })
      .catch((err) => {
        //console.log(err);
        alert(JSON.stringify(err));
      });
  }

  return (
    <div className="center-v-1">
      <div className="vspace-0" />
      <button className="btn-round-1" onClick={() => history.push("/discover")}>
        {t("discover")} <i className="fa fa-search" />
      </button>
      {state.loading ? (
        <div className="quiz-item-loading-container">
          <Loading />
        </div>
      ) : (<div>
        <div className="flex-raster-1">
          <QuizListContainer data={state.data} delQuiz={delFromQuizshelf} />
        </div>
        {showmore && <div className="center-h-1"><button onClick={() => setLimit()}>Show more</button></div>}
      </div>

        )}
      {state.error ? state.error : null}
    </div>
  );
}

export default QuizShelf;
