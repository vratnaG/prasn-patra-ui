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
    <div className="li-body-1 quiz-display-card" id={props.data.id}>
      <div className="center-hv-1">
        <img className="square-round-1" src={props.data.logo} alt="" />
      </div>
      <div className="li-content-1">
        <div className="t4-2">{props.data.title}</div>
        <div className="t4-3">{props.data.subTitle}</div>
        <div className="quiz-lang">{props.data.language}</div>
        <div className="quiz-shelf-del">
          <button className="btn-round-1" onClick={delFromQuizshelf}>{t("delete")}</button>
          <button className="btn-round-1" onClick={() => history.push('/test/' + props.data.quizId)}>{t("take_test")}</button>
          {props.data.completed && <button className="btn-round-1" onClick={() => history.push('/result/' + props.data.quizId)}>{t("reports")}</button>}
        </div>
      </div>
    </div>
  );
}

export default QuizDisplayCard;
