import React, { useState } from "react";
import "../../styles/quizlist.css";
import axios from "axios";
import Conf from "../../config.json";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";

function QuizDisplayCardBank(props) {  
  const {t} = useTranslation();
  const [preview, setPreview] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const history = useHistory();
  //console.log(props);
  function delFromQuizBank() {
    axios
      .delete(Conf.basURL + "/quizbank/" + props.data.id)
      .then((res) => {
        //console.log(res.status);
        alert(JSON.stringify(res.data));
      })
      .catch((err) => {
        //console.log(err);
        alert(JSON.stringify(err));
      });
  }
  function previewFromQuiz() {
    axios
      .get(`${Conf.basURL}/quizbank/${props.data.id}`)
      .then((response) => {
        //console.log(response.data);
        setPreviewData(response.data);
        //console.log(previewData);
      })
      .catch((error) => {
        console.log(error);
      });

    setPreview(!preview);
  }
  return (
    <div>
      <div className="li-body-1 quiz-display-card" id={props.data.id}>
      <div className="center-hv-1">
        <img className="li-avatar-1" src={props.data.logo} alt="" />
        </div> 

        <div className="li-content-1">
          <div className="t4-2">{props.data.title}</div>
          <div className="t4-3">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
          <div className="quiz-shelf-del">
  <button className="btn-round-1" onClick={delFromQuizBank}>{t("delete")}</button>
              <button className="btn-round-1" onClick={() => history.push("/edit/" + props.data.id)}>
                {t("edit")}
              </button>
              {preview ? (
                previewData ? (
                  <p>Privew not Available</p>
                ) : (
                  "loading ...."
                )
              ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizDisplayCardBank;
