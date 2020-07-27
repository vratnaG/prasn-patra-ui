import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import QuizDisplayCardBank from "./QuizDisplayCardBank";
import useHttpGet from "../../hooks/useHttpGet";
import "../../styles/quizlist.css";
import PpLogo from "../../assets/PpLogo";
import "../../styles/buttons.css";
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
    <div>
      {/* <SearchBar /> */}
      {addquizbutton ? (
        <div>
          <button className="button button4" onClick={() => addButtonStatus()}>
            cancel
          </button>
        </div>
      ) : (
        <div>
          <button
            className="button button4"
            onClick={() => {
              addButtonStatus(), history.push("/create");
            }}
          >
            create Quiz
          </button>
          {state.loading ? (
            <div className="quiz-item-loading">{PpLogo()}</div>
          ) : (
            <div>
              <div className="quiz-list-container">{mapItems(state.data)}</div>
            </div>
          )}
          {state.error ? state.error : null}
        </div>
      )}
    </div>
  );
}

export default QuizBank;
