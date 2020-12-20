import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom/cjs/react-router-dom.min";
import { UserContext } from "../PrasnPatraRoutes";
import CONF from "../config.json";
import { useToasts } from "react-toast-notifications";
import axios from "axios";
import {authFetch} from '../authProvider.tsx'

function QuizKeyPage(props) {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const { addToast } = useToasts();
  const [key, setKey] = useState("NA");
  function getProtectedQuiz() {
    //console.log("protected");

    const quizUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.userId +
      "/prasn-patra-shelf/" +
      props.ppId;
    const headers = {
      "quiz-key": key,
    };

    authFetch(quizUrl, { headers: headers })
      .then(response=>response.json())
      .then((data) => {
        props.success(data);
      })
      .catch((error) => {
        if (error.message == "Request failed with status code 403")
          failedQuizKey();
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
      <div id="home_header">
        <div id="header_tabs">
          <div className="header_tab">
            <div className="display-t4-1">Protected Quiz</div>
          </div>
        </div>
        <div id="header_profile">
          <div id="pp-btn-secondary" onClick={props.close}>
            Exit
          </div>
        </div>
      </div>
      <div id="home_tab_panel t4-2" className="center-v-1">
      <div className="vspace-1" />
        This Quiz is protected. Please enter key!
        <div className="vspace-1" />
        <input
          type="number"
          style={{"text-align": "center"}}
          placeholder="Enter quiz key"
          onChange={(e) => setKey(e.target.value)}
        />
         <div className="vspace-1" />
        <div id="pp-btn-secondary" onClick={getProtectedQuiz}>
          Go
        </div>
      </div>
    </div>
  );
}

export default QuizKeyPage;
