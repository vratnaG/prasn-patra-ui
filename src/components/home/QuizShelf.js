import React, { useEffect, useState } from "react";
import QuizDisplayCardShelf from "./QuizDisplayCardShelf";
import useHttpGet from "../../hooks/useHttpGet";
import "../../styles/quizlist.css";
import Conf from "../../config.json";
import { useHistory } from "react-router";
import Loading from "../Loading";
import { useTranslation } from "react-i18next";

function QuizListContainer(props) {
  //console.log("del", props.data);
  return props.data.length ? (
    props.data.map((quizCard) => (
      <div className="quiz-item-len">
        <QuizDisplayCardShelf data={quizCard} />
      </div>
    ))
  ) : (
    <div className={"quiz-item-len"}>{/* <button>Add Item</button> */}</div>
  );
}
function QuizShelf() {
  const state = useHttpGet(Conf.basURL + "/quizshelf/");
  const history = useHistory();
  const {t} = useTranslation()

  // useEffect(
  //   function delEffect() {

  //   }
  // ,[])

  return (
    <div className="center-hv-1">
      <div className="vspace-0" />
      <button className="btn-round-1" onClick={() => history.push("/discover")}>
        {t("discover")}
      </button>
      <div className="vspace-0" />
      {state.loading ? (
        <div className="quiz-item-loading-container">
          <Loading/>
        </div>
      ) : (
        <div className="quiz-list-container">
          <QuizListContainer data={state.data} />
        </div>
      )}
      {state.error ? state.error : null}
    </div>
  );
}

export default QuizShelf;
