import React, { useState, useEffect, useContext } from "react";
import Loading from "../components/Loading";
import { useParams, useHistory } from "react-router";
import CONF from "../config.json";
import { UserContext } from "../routes";
import QuizKeyPage from "./QuizKeyRequired";
import ExamRunner from "../components/ExamRunner";
import axios from "axios";

function QuizTestPage() {
  // const userProfile = useContext(UserContext);
  const userProfile = {
    userId: "5f4f81e2f7bb967caa4c6a46",
    sourceUserId: "guest",
    name: "Anand",
    avatarUrl: "5f831e91ffdbacb6d859cd6c",
  };

  const history = useHistory();
  const [isBackButtonClicked, setBackButtonPress] = useState(false);
  const [prasnPatra, setPrasnPatra] = useState({ sections: [] });
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [isProtected, setProtected] = useState(false);

  // var countDownTime = 0;
  let { quizId } = useParams();
  function setQuizData(data) {
    setPrasnPatra(data);
    setLoading(false);
  }

  useEffect(() => {
    const quizUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.userId +
      "/prasn-patra-shelf/" +
      quizId +
      "/";

    axios.get(quizUrl)
      .then((data) => {
        if (data.status == 200) { setPrasnPatra(data.data), setLoading(false) };
        if (data.status == 403) { setProtected(true) };
      })
      .catch((error) => alert(JSON.stringify(error)));
  }, []);

  useEffect(() => {
    window.history.pushState(null, null, window.location.pathname);
    window.addEventListener("popstate", onBackButtonEvent);
    //logic for showing popup warning on page refresh
    window.onbeforeunload = function () {
      if (window.location.pathname.substring(0, 6) == "/test/") {
        setStarted("reload");
        return "Are you sure";
      }
    };
    return () => {
      if (started == "reload") {
        submitQuiz();
      }
      window.removeEventListener("popstate", onBackButtonEvent);
    };
  }, [])

  const onBackButtonEvent = (e) => {
    e.preventDefault();
    if (!isBackButtonClicked) {
      if (window.confirm("Do you want to leave this test")) {
        setBackButtonPress(true);
        history.push("/");
      } else {
        window.history.pushState(null, null, window.location.pathname);
        setBackButtonPress(false);
      }
    }
  };


  function submitQuiz(resp, startTime) {
    console.log("submitting...", startTime,  resp )
    const payload = {
      startedAt: startTime.toISOString(),
      response: resp,
      sessionId: prasnPatra.sessionId
    }

    const evalUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.userId +
      "/quizbank/" +
      prasnPatra.id +
      "/evaluate";

    axios.post(evalUrl, payload)
      .then((data) => {
        console.log(data.data)
        history.push("/result/" + prasnPatra.id);
      })
      .catch((err) => {
        alert(JSON.stringify(err))
      });
  }



  return (
    <div className="page-container">
      {loading ? (
        isProtected ? (
          <QuizKeyPage success={setQuizData} quizId={quizId} />
        ) : (
            <Loading />
          )
      ) : (
          <ExamRunner prasnPatra={prasnPatra} submit={submitQuiz} />
        )}

    </div>
  );
}

export default QuizTestPage;
