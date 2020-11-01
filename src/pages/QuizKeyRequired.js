import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min';
import { UserContext } from '../routes';
import CONF from "../config.json";
import { useToasts } from "react-toast-notifications";
import axios from 'axios';

function QuizKeyPage(props) {
  const userProfile = useContext(UserContext);
  const { addToast } = useToasts();
  const [key, setKey] = useState("NA");
  function getProtectedQuiz() {
    console.log("protected");

    const quizUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/prasn-patra-shelf/" +
      props.quizId;
    const headers = {
      "quiz-key": key,
    };

    axios.get(quizUrl, { headers: headers })
      .then((data) => {
        data.status == 200 ? props.success(data.data) : null
        data.status == 403 ? failedQuizKey() : null
      })
      .catch((error) => {
        alert(JSON.stringify(error))
      });

  }

  function failedQuizKey() {
    // setProtected(true);
    addToast(
      <div>
        <div className="t4-3">Invalid Key</div> Please provide correct key
          </div>,
      {
        appearance: "error",
        autoDismiss: true,
      }
    );
  }


  return (
    <div>
      <div className="display-t4-1">Protected Quiz</div>
      <div className="vspace-1" />
      <input
        type="number"
        placeholder="input quiz key"
        onChange={(e) => setKey(e.target.value)}
      />
      <button onClick={getProtectedQuiz}>Go</button>
    </div>
  )
}

export default QuizKeyPage
