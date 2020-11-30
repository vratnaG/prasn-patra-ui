import React, { useState } from "react";
import "../../styles/quizlist.css";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";
import FaconButton from "../FaconButton";
function QuizDisplayCardBank(props) {
  const { t } = useTranslation();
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
          <img className="square-round-1" src={imgUrlResolver(props.data.logo)} alt="" />
        </div>
        <div className="li-content-1">
          <div className="title">{props.data.title}</div>
          <div className="category">{props.data.category}</div>
          <div className="space-btw"><div className="quiz-lang">{props.data.language}</div> <i className={props.data.published ? "fa fa-check-circle" : "fa fa-braille"} aria-hidden="true" /> </div>
        </div>
      </div>
      <div className="flex-space-around">
        <FaconButton
          title={t("delete")}
          onClick={delFromQuizBank}
          facon={"fa fa-trash"}
        />
        <FaconButton
          title={t("clone")}
          onClick={cloneQuiz}
          facon={"fa fa-clone"}
          
        />
        <FaconButton
          title={t("stats")}
          onClick={() => {props.data.published? history.push('/stats/' + props.data.id): null}}
          facon={"fa fa-line-chart"}
          primary={props.data.published}
        />
        <FaconButton
          title={props.data.published? t("view") : t("edit")}
          onClick={() => history.push("/edit/" + props.data.id)}
          facon={props.data.published? "fa fa-eye": "fa fa-pencil"}
        />
        </div>
    </div>
  );
}

export default QuizDisplayCardBank;
