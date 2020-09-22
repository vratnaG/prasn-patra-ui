import React, { useState } from "react";
import "../../styles/quizlist.css";
import axios from "axios";
import Conf from "../../config.json";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Loading from "../Loading";

function QuizDisplayCardBank(props) {
  const { t } = useTranslation();
  const [preview, setPreview] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const history = useHistory();
  //console.log(props);
  function delFromQuizBank() {
    props.delQuiz(props.data.id);
  }

  function cloneQuiz() {
    props.cloneCreate(props.data.id);
  }

  return (
    <div className="flex-col-1 basic-card">
      <div className="flex-row-1" id={props.data.id}>
        <div className="center-v-1">
          <img className="square-round-1" src={props.data.logo} alt="" />
        </div>
        <div className="li-content-1">
          <div className="title">{props.data.title}</div>
          <div className="subtitle">{props.data.subTitle}</div>
          <div className="space-btw"><div className="quiz-lang">{props.data.language}</div> <i className={props.data.published ? "fa fa-check-circle" : "fa fa-braille"} aria-hidden="true" /> </div>
        </div>
      </div>
      <div className="flex-space-around">
        <button className="btn-round-1" onClick={delFromQuizBank}>{t("delete")}</button>
        <button className="btn-round-1" onClick={cloneQuiz}>{t("clone")}</button>
        <button className="btn-round-1" onClick={() => history.push("/edit/" + props.data.id)}>{t("edit")}</button>
      </div>
    </div>
  );
}

export default QuizDisplayCardBank;
