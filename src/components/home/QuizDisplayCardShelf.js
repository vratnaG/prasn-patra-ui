import React, { useEffect } from "react";
import "../../styles/quizlist.css";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";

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
          <img className="square-round-1" src={props.data.logo} alt="" />
        </div>
        <div className="li-content-1">
          <div className="title">{props.data.title}</div>
          <div className="subtitle">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
        </div>
      </div>
      <div className="flex-space-around">
          <button className="btn-round-1" onClick={delFromQuizshelf}>{t("delete")}</button>
          <button className="btn-round-1" onClick={() => history.push('/test/' + props.data.quizId)}>{t("take_test")}</button>
          <button className="btn-round-1" onClick={() => history.push('/result/' + props.data.quizId)} disabled={!props.data.completed}>{t("reports")}</button>
      </div>
    </div>
  );
}

export default QuizDisplayCard;
