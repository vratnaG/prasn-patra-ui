import React, { useContext, useState,useEffect } from 'react'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min';
import { UserContext } from '../routes';
import CONF from "../config.json";
import { useToasts } from "react-toast-notifications";

function QuizKeyPage(props) {
    const userProfile = useContext(UserContext);
    const {addToast} = useToasts();
    const [key, setKey] = useState("NA");  
    function getProtectedQuiz() {
        console.log("protected");
    
        const quizUrl =
          CONF.baseUrl +
          "user/" +
          userProfile.profile.profile.userId +
          "/quizshelf/" +
          props.quizId;
        const headers = {
          "quiz-key": key,
        };
    
        fetch(quizUrl, { headers: headers }).then((response) => {
          if (!response.ok) throw new Error(response.status);
          else return response.json();
        })
        .then((data) => {
          props.success(data)
        })
        .catch((error) => failedQuizKey());
    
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
