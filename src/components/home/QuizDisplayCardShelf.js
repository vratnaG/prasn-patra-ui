import React, { useEffect } from "react";
import "../../styles/quizlist.css";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";
import Popup from "reactjs-popup";
import Share from "../Share";
import FaconButton from "../FaconButton";
import CONF from "../../config.json";
import { intersection } from "lodash";

function QuizDisplayCard(props) {
  const { t } = useTranslation();
  const history = useHistory();
  function delFromQuizshelf() {
    props.delQuiz(props.data.id);
  }
  function truncate(str, n) {
    return str.length > n ? str.substr(0, n - 1) + "&hellip;" : str;
  }
  return (
    <div id="pp-display-card">
      <div id="pp-overall">
        <div id="pp-title-logo">
          <img className="pp-card-logo" src={imgUrlResolver(props.data.logo)} />
          <div id="pp-title-category">
            <div id="pp-title">
              <label>{truncate(props.data.title, 60)}</label>
            </div>
            <div id="pp-category-rating">
              <div>
                <i className="fa fa-lock" style={{ paddingRight: "15px" }} />
                <label>{props.data.category}</label>
              </div>
              <div>
                <i className="fa fa-star" style={{ color: "#F9C40A" }} />
                <label>{props.data.rating}</label>
              </div>
            </div>
          </div>
        </div>
        <div id="pp-info">
          <div id="pp-info-label">
            <i className="fa fa-clock-o" /> Time {props.data.maxTimeSec / 60}{" "}
            min
          </div>
          <div id="pp-info-label">
            <i className="fa fa-file-text" />{" "}
            <label>Questions {props.data.quesCount}</label>
          </div>
          <div id="pp-info-label">
            <i className="fa fa-file" />{" "}
            <label>Marks {props.data.maxScore}</label>
          </div>
        </div>
        <div id="pp-tag-n-action">
          <div className="flex-raster-1">
            <label id="pp-tag-2">{props.data.language}</label>
            {props.data.tags.map((item, i) => (
              <label id={"pp-tag-"+(i%3)}>{item}</label>
            ))}
          </div >
          <div id="pp-del-share">
            <i
              id="pp-delete"
              onClick={delFromQuizshelf}
              className="fa fa-trash"
              style={{ paddingLeft: "15px", cursor: "pointer" , color: "#1098F7"}}
            />
            <i
              id="share"
              className="fa fa-share-alt-square"
              style={{ paddingLeft: "15px", cursor: "pointer", color: "#1098F7" }}
            />
          </div>
        </div>
      </div>
      <div id="pp-action">
        <div
          id="pp-btn-primary"
          onClick={() => {
            const conf = confirm(" Ready to take test!");
            if (!conf) return;
            history.push("/test/" + props.data.ppId);
          }}
        >
          START
        </div>
        <div
          id="pp-btn-secondary"
          onClick={() => {
            history.push("/result/" + props.data.ppId);
          }}
        >
          Report
        </div>
      </div>
    </div>
  );
}

export default QuizDisplayCard;
