import React, { useEffect } from "react";
import "../../styles/quizlist.css";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";
import Popup from "reactjs-popup";
import Share from "../Share";
import FaconButton from "../FaconButton";
import CONF from "../../config.json";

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
        <FaconButton
          title={t("delete")}
          onClick={delFromQuizshelf}
          facon={"fa fa-trash"}
        />
        <FaconButton
          title={t("take_test")}
          onClick={() => { const conf = confirm(" Ready to take test!"); if (!conf) return; history.push('/test/' + props.data.ppId) }}          
          facon={"fa fa-bullseye"}
        />
        <FaconButton
          title={t("report")}
          onClick={() => {props.data.completed? history.push('/result/' + props.data.ppId):null}}
          facon={props.data.completed? "fa fa-bar-chart": "fa fa-ban"}
        />
        <Popup trigger={
        <FaconButton
          title={t("share")}
          facon={"fa fa-share"}
        />}
          modal={true}
          closeOnDocumentClick={true}
        >
          <Share message={props.data.title} link={ CONF.uiBaseUrl + "overview/" + props.data.ppId} />
        </Popup>
      </div>
    </div>
  );
}

export default QuizDisplayCard;
