import React, { useEffect } from "react";
import "../../styles/quizlist.css";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";

function QuizDisplayCard(props) {
  const { t } = useTranslation();
  const history = useHistory();
  function delFromQuizshelf() {
    props.delQuiz(props.data.id);
  }
  return (
    <div className="flex-col-1 basic-card" id={props.data.id}>
      <div className="flex-row-1">
        <div className="center-v-1">
          <img className="square-round-1" src={imgUrlResolver(props.data.logo)} alt="" />
        </div>
        <div className="li-content-1">
          <div className="title">{props.data.title}</div>
          <div className="subtitle">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
        </div>
      </div>
      <div className="flex-space-around">
          <button  onClick={delFromQuizshelf}><i className="fa fa-trash" aria-hidden="true"/></button>
          <button  onClick={() => {const conf = confirm(" Ready to take test!"); if(!conf)return; history.push('/test/' + props.data.ppId)}}><i className="fa fa-play-circle" aria-hidden="true"/></button>
          <button  onClick={() => {history.push('/result/' + props.data.ppId)}} disabled={!props.data.completed}>  
            <span className="fa-stack">
              <i className="fa fa-bar-chart" aria-hidden="true"/>
              {!props.data.completed && <i className="fa fa-ban fa-stack-2x text-error" aria-hidden="true"/>}
            </span>
          </button>
      </div>
    </div>
  );
}

export default QuizDisplayCard;
