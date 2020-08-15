import React, { useEffect, useState } from "react";
import QuizDisplayCardShelf from "./QuizDisplayCardShelf";
import useHttpGet from "../../hooks/useHttpGet";
import "../../styles/quizlist.css";
import PpLogo from "../../assets/PpLogo";
import Conf from "../../config.json";
import { useHistory } from "react-router";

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
  // useEffect(
  //   function delEffect() {

  //   }
  // ,[])

  return (
    <div className="center-hv-1">
       <div className="vspace-0"/>
      <button className="btn-round-1" onClick={()=>history.push("/discover")}>Discover</button>
      <div className="vspace-0"/>
      {state.loading ? (
        <div className="quiz-item-loading-container">
          <div className="quiz-item-loading">{PpLogo()}</div>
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
