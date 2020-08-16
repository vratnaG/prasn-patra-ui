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
      <div className="li-body-1 quiz-display-card" id={props.data.id}>
        <div className="center-hv-1">
        <img className="li-avatar-1" src={props.data.logo} alt="" />
        </div>        
        <div className="li-content-1">
          <div className="t4-2">{props.data.title}</div>
          <div className="t4-3">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
          <div className="quiz-shelf-del">
            <button onClick={delFromQuizshelf}>Delete</button>
            <button onClick={()=>history.push('/test/'+props.data.quizId)}>Take Test</button>
            {props.data.completed && <button onClick={()=>history.push('/result/'+props.data.quizId)}>Reports</button>}
          </div>
        </div>
      </div>
  );
}

export default QuizDisplayCard;
