import React, { useState, useEffect, useContext } from "react";
import Loading from "../components/Loading";
import QtInstruction from "../components/quiz_test/QtInstruction";
import { useParams, useHistory } from "react-router";
import CONF from "../config.json";
import QtSection from "../components/quiz_test/QtSection";
import QtQuestion from "../components/quiz_test/QtQuestion";
import Explorer from "../components/quiz_test/Explorer";
import { UserContext } from "../routes";
import { createSecretKey } from "crypto";
import { useToasts } from "react-toast-notifications";
import QuizKeyPage from "./QuizKeyRequired";
import QuizTestTop from "../components/quiz_test/QuizTestTop";

const initTimer = {
  d: 0,
  h: 0,
  m: 0,
  s: 0,
  flag: "danger",
};

function QuizTestPage() {
  const userProfile = useContext(UserContext);
  const history = useHistory();
  const { addToast } = useToasts();
  const [instructions, setInstructions] = useState({
    text: "",
    attachments: [],
  });
  const [isBackButtonClicked, setBackbuttonPress] = useState(false);

  const [timer, setTimer] = useState(initTimer);
  const [quizdata, setQuizdata] = useState({ quiz: { sections: [] } });
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [nav, setNav] = useState({
    page: "section",
    sectionId: 0,
    questionId: 0,
  });
  const [response, setResponse] = useState({});
  const [isProtected, setProtected] = useState(false);
  const [key, setKey] = useState({});

  // var countDownTime = 0;
  let { quizId } = useParams();
  var x;
  function setQuizData(data) {
    setQuizdata(data);
    setLoading(false);
  }
  function failedQuizKey() {
    setProtected(true);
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

  useEffect(() => {
    const quizUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/quizshelf/" +
      quizId;
    const instrUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/quizbank/" +
      quizId +
      "/instructions";

    fetch(quizUrl)
      .then((response) => {
        if (!response.ok) throw new Error(response.status);
        else return response.json();
      })
      .then((data) => {
        setQuizdata(data), setLoading(false);
      })
      .catch((error) => setProtected(true));

    fetch(instrUrl)
      .then((response) => response.json())
      .then((data) => {
        setInstructions(data);
      });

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
  }, []);

  // function getProtectedQuiz() {
  //   console.log("protected");

  //   const quizUrl =
  //     CONF.baseUrl +
  //     "user/" +
  //     userProfile.profile.profile.userId +
  //     "/quizshelf/" +
  //     quizId;
  //   const headers = {
  //     "quiz-key": key,
  //   };

  //   fetch(quizUrl, { headers: headers }).then((response) => {
  //     if (!response.ok) throw new Error(response.status);
  //     else return response.json();
  //   })
  //   .then((data) => {
  //     setQuizdata(data), setLoading(false);
  //   })
  //   .catch((error) => failedQuizKey());

  // }

  const onBackButtonEvent = (e) => {
    e.preventDefault();
    if (!isBackButtonClicked) {
      if (window.confirm("Do you want to leave this test")) {
        setBackbuttonPress(true);
        history.push("/");
      } else {
        window.history.pushState(null, null, window.location.pathname);
        setBackbuttonPress(false);
      }
    }
  };
  useEffect(() => {
    if (!started || !quizdata.quiz.maxTimeSec) return;

    const countDownTime =
      new Date().getTime() + quizdata.quiz.maxTimeSec * 1000;
    const intervalId = setInterval(() => startTimer(countDownTime), 1000);
    x = intervalId;
    console.log("interval id", intervalId);
    return () => {
      clearTimeout(intervalId);
    };
  }, [started]);

  // Update the count down every 1 second
  function startTimer(countDownTime) {
    console.log("timer started");
    var now = new Date().getTime();
    // Find the distance between now and the count down date
    var distance = countDownTime - now;

    // Time calculations for days, hours, minutes and seconds
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    const val = hours + ":" + minutes + ":" + seconds;
    let timeElapsed = distance / countDownTime;
    setTimer({
      d: days,
      h: hours,
      m: minutes,
      s: seconds,
      flag: timeElapsed > 0.90 ? "incorrect" : timeElapsed > 0.70 ? "yellow" : "correct",
    });
    // If the count down is finished, write some text
    if (distance < 0) {
      clearInterval(x);
      setTimer(initTimer);
      submitQuiz();
    }
  }
  function submitQuiz() {
    const evalUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/quizbank/" +
      quizdata.id +
      "/evaluate";
    fetch(evalUrl, {
      method: "POST",
      body: JSON.stringify(response),
    })
      .then((response) => response.json())
      .then((data) => {
        history.push("/result/" + quizdata.id);
        // history.push("/feedback?" + JSON.stringify(data));
      });
  }
  function saveResponse(qid, res) {
    let newres = { ...response };
    newres[qid] = res;
    setResponse(newres);
    console.log("res", newres);
  }
  function onNext() {
    if (nav.page == "section") {
      setNav({ page: "question", sectionId: nav.sectionId, questionId: 0 });
      return;
    }
    if (nav.page == "question") {
      let qlen = quizdata.quiz.sections[nav.sectionId].questions.length;

      if (nav.questionId + 1 < qlen) {
        setNav({
          page: "question",
          sectionId: nav.sectionId,
          questionId: nav.questionId + 1,
        });
        return;
      }

      let slen = quizdata.quiz.sections.length;
      if (nav.sectionId + 1 < slen) {
        setNav({
          page: "section",
          sectionId: nav.sectionId + 1,
          questionId: nav.questionId,
        });
        return;
      }
    }
  }

  function onPrev() {
    if (nav.page == "section" && nav.sectionId - 1 >= 0) {
      let questionId =
        quizdata.quiz.sections[nav.sectionId - 1].questions.length - 1;
      setNav({
        page: "question",
        sectionId: nav.sectionId - 1,
        questionId: questionId,
      });
      return;
    }
    if (nav.page == "question" && nav.questionId - 1 >= 0) {
      setNav({
        page: "question",
        sectionId: nav.sectionId,
        questionId: nav.questionId - 1,
      });
      return;
    } else {
      setNav({
        page: "section",
        sectionId: nav.sectionId,
        questionId: nav.questionId,
      });
      return;
    }
  }

  function onNavigate(page, sectionId, questionId) {
    setNav({
      page: page,
      sectionId: sectionId,
      questionId: questionId,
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
          <div>
            {started == false && (
              <QtInstruction data={instructions} start={setStarted} />
            )}
            {/* {started && (
              <QuizTestTop submitQuiz={submitQuiz} timer={timer} />
            )} */}
            {started && nav.page === "section" && (
              <QtSection
                id={nav.sectionId}
                data={quizdata.quiz.sections[nav.sectionId]}
                prev={onPrev}
                next={onNext}
                navigate={onNavigate}
                submitQuiz={submitQuiz} timer={timer}
                explorerdata={quizdata.quiz.sections}
              />
            )}
            {started && nav.page === "question" && (
              <div>
                <QtQuestion
                  data={
                    quizdata.quiz.sections[nav.sectionId].questions[
                    nav.questionId
                    ]
                  }
                  response={response}
                  saveResponse={saveResponse}
                  prev={onPrev}
                  next={onNext}
                  navigate={onNavigate}
                  submitQuiz={submitQuiz} timer={timer}
                  explorerdata={quizdata.quiz.sections}
                />
              </div>
            )}
          </div>
        )}
      {started && nav.page === "explorer" && (
        <Explorer
          data={quizdata.quiz.sections}
          nav={nav}
          navigate={onNavigate}
        />
      )}
    </div>
  );
}

export default QuizTestPage;
