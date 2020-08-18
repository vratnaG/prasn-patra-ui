import React, { useEffect } from "react";
import "../../styles/quizlist.css";
import axios from "axios";
import Conf from "../../config.json";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";

function QuizDisplayCard(props) {
  const {t} = useTranslation();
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
  <button className="btn-round-1" onClick={delFromQuizshelf}>{t("delete")}</button>
            <button className="btn-round-1" onClick={()=>history.push('/test/'+props.data.quizId)}>{t("take_test")}</button>
  {props.data.completed && <button className="btn-round-1" onClick={()=>history.push('/result/'+props.data.quizId)}>{t("reports")}</button>}
          </div>
        </div>
      </div>
  );
}

export default QuizDisplayCard;
