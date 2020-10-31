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
          <div className="subtitle">{props.data.subTitle}</div>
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
          facon={props.data.published? "fa fa-line-chart" : "fa fa-ban"}
        />
        <FaconButton
          title={props.data.published? t("view") : t("edit")}
          onClick={() => history.push("/edit/" + props.data.id)}
          facon={props.data.published? "fa fa-eye": "fa fa-pencil"}
        />
        {/* <button onClick={delFromQuizBank}><i className="fa fa-trash" aria-hidden="true" /></button>
        <button onClick={cloneQuiz}><i className="fa fa-clone" aria-hidden="true" /></button>
        <button onClick={() => { history.push('/stats/' + props.data.id) }} disabled={!props.data.published}>
          <span className="fa-stack">
            <i className="fa fa-line-chart" aria-hidden="true" />
            {!props.data.published && <i className="fa fa-ban fa-stack-2x text-error" aria-hidden="true" />}
          </span>
        </button>
        <button onClick={() => history.push("/edit/" + props.data.id)}>{props.data.published ? <i className="fa fa-eye" aria-hidden="true" /> : <i className="fa fa-pencil" aria-hidden="true" />}</button> */}
      </div>
    </div>
  );
}

export default QuizDisplayCardBank;
