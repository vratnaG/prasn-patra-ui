import React, { useEffect, useReducer, useState } from "react";
import QuizDisplayCardShelf from "./QuizDisplayCardShelf";
import "../../styles/quizlist.css";
import Conf from "../../config.json";
import { useHistory } from "react-router";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";
import axios from "axios";

function QuizListContainer(props) {
  //console.log("del", props.data);
  return props.data.length ? (
    props.data.map((quizCard) => (
      <div className="quiz-item-len">
        <QuizDisplayCardShelf data={quizCard} delQuiz={props.delQuiz} />
      </div>
    ))
  ) : (
      <div className={"quiz-item-len"}>{/* <button>Add Item</button> */}</div>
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
  //const state = useHttpGet(Conf.basURL + "/quizshelf/");
  const history = useHistory();
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [reload, setReload] = useState(true);

  useEffect(() => {
    console.log("quiz_shelf:", state);
    axios
      .get(Conf.basURL + "/quizshelf/")
      .then((response) => {
        dispatch({ type: "FETCH_SUCCESS", payload: response.data });
      })
      .catch((error) => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, [reload]);

  function delFromQuizshelf(quesId) {
    console.log(quesId);
    setReload(!reload);
    axios
      .delete(Conf.basURL + "/quizshelf/" + quesId)
      .then((res) => {
        //console.log(res.status);
        alert(JSON.stringify(res.data));
      })
      .catch((err) => {
        //console.log(err);
        alert(JSON.stringify(err));
      });
  }

  return (
    <div className="center-hv-1">
      <div className="vspace-0" />
      <button className="btn-round-1" onClick={() => history.push("/discover")}>
        {t("discover")}
      </button>
      <div className="vspace-0" />
      {state.loading ? (
        <div className="quiz-item-loading-container">
          <Loading />
        </div>
      ) : (
          <div className="quiz-list-container">
            <QuizListContainer data={state.data} delQuiz={delFromQuizshelf} />
          </div>
        )}
      {state.error ? state.error : null}
    </div>
  );
}

export default QuizShelf;
