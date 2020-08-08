import React, { useEffect } from "react";
import "../../styles/quizlist.css";
import axios from "axios";
import Conf from "../../config.json";
import { useHistory } from "react-router-dom";

function QuizDisplayCard(props) {
  const history = useHistory();
  function delFromQuizshelf() {
    console.log(props.data.id);

    axios
      .delete(Conf.basURL + "/quizshelf/" + props.data.id)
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
    <div>
      <div className="quiz-display-card " id={props.data.id}>
        <img className="quiz-logo" src={props.data.logo} alt="" />

        <div className="quiz-desc">
          <div className="quiz-title">{props.data.title}</div>
          <div className="quiz-subtitle">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
          <div className="quiz-shelf-del">
            <button onClick={delFromQuizshelf}>Delete</button>
            <button onClick={()=>history.push('/test/'+props.data.quizId)}>Take Test</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizDisplayCard;
