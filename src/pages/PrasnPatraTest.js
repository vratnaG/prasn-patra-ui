import React, { useState, useEffect, useContext } from "react";
import Loading from "../components/Loading";
import { useParams, useHistory } from "react-router";
import CONF from "../config.json";
import { UserContext } from "../PrasnPatraRoutes";
import QuizKeyPage from "./PrasnPatraKeyRequired";
import ExamRunner from "../components/ExamRunner";
import axios from "axios";
import { authFetch } from "../authProvider.tsx";

function QuizTestPage() {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };

  const history = useHistory();
  const [isBackButtonClicked, setBackButtonPress] = useState(false);
  const [prasnPatra, setPrasnPatra] = useState({ sections: [] });
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [isProtected, setProtected] = useState(false);

  // var countDownTime = 0;
  let { ppId } = useParams();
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
      ppId +
      "/";

    authFetch(quizUrl)
      .then((data)=>data.json())
      .then((data) => {
        setPrasnPatra(data), setLoading(false) 
        
      })
      .catch((error) => {if (error.message == 'Request failed with status code 403') { setProtected(true) };});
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
    //console.log("submitting...", startTime,  resp )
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

    authFetch(evalUrl, {method: "POST", body: JSON.stringify(payload)})
      .then(res=>res.json())
      .then((data) => {
        //console.log(data)
        history.push("/result/" + prasnPatra.id);
      })
      .catch((err) => {
        alert(JSON.stringify(err))
      });
  }



  return (
    <div >
      {loading ? (
        isProtected ? (
          <QuizKeyPage success={setQuizData} ppId={ppId} />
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
