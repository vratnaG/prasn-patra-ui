import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import QuizDisplayCardBank from "./QuizDisplayCardBank";
import useHttpGet from "../../hooks/useHttpGet";
import "../../styles/quizlist.css";
import PpLogo from "../../assets/PpLogo";
import Conf from "../../config.json";
// import QuizFullBody from "./QuizFullBody";

function mapItems(data) {
  //   data.push(...data);
  //   data.push(...data);

  return data.length
    ? data.map((quizCard) => (
        <div className={"quiz-item-len"}>
          <QuizDisplayCardBank data={quizCard} />
        </div>
      ))
    : null;
}

function QuizBank() {
  const state = useHttpGet(Conf.basURL + "/quizbank");
  const [addquizbutton, setAddQuizButton] = useState(false);
  const history = useHistory();
  function addButtonStatus() {
    setAddQuizButton(!addquizbutton);
  }

  return (
    <div className="center-hv-1">
      <div className="vspace-0"/>
      <button
        className="btn-round-1"
        onClick={() => {
          addButtonStatus(), history.push("/create");
        }}
      >
        Create Quiz
      </button>
      <div className="vspace-0"/>
      {state.loading ? (
        <div className="quiz-item-loading-container">
          <div className="quiz-item-loading">{PpLogo()}</div>
        </div>
      ) : (
          <div className="quiz-list-container">{mapItems(state.data)}</div>
      )}
      {state.error ? state.error : null}
    </div>
  );
}

export default QuizBank;
