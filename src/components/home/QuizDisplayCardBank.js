import React, { useState } from "react";
import "../../styles/quizlist.css";
import axios from "axios";
import Conf from "../../config.json";
import { useHistory } from "react-router-dom";
function QuizDisplayCardBank(props) {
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
      <div className="quiz-display-card " id={props.data.id}>
        <img className="quiz-logo" src={props.data.logo} alt="" />

        <div className="quiz-desc">
          <div className="quiz-title">{props.data.title}</div>
          <div className="quiz-subtitle">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
          <div className="quiz-shelf-del">
            <button onClick={delFromQuizBank}>Delete</button>
            <div>
              <button onClick={() => history.push("/edit/" + props.data.id)}>
                Edit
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
    </div>
  );
}

export default QuizDisplayCardBank;
