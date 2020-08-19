import React, { useState, useEffect } from "react";
import Loading from "../Loading";
import QtInstruction from "./QtInstruction";
import { useParams, useHistory } from "react-router";
import CONF from "../../config.json";
import QtSection from "./QtSection";
import QtQuestion from "./QtQuestion";
import Explorer from "./Explorer";

const initTimer = {
  d: 0,
  h: 0,
  m: 0,
  s: 0,
  situation: "",
};
function QtPage() {
  const history = useHistory();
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
  // var countDownTime = 0;
  let { quizId } = useParams();
  var x;

  useEffect(() => {
    fetch(CONF.basURL + "/quizshelf/" + quizId)
      .then((response) => response.json())
      .then((data) => {
        setQuizdata(data), setLoading(false);
      });
    fetch(CONF.basURL + "/quizbank/" + quizId + "/instructions")
      .then((response) => response.json())
      .then((data) => {
        setInstructions(data);
      });

    window.history.pushState(null, null, window.location.pathname);
    window.addEventListener("popstate", onBackButtonEvent);

    //logic for showing popup warning on page refresh
    window.onbeforeunload = function () {
      if (window.location.pathname.substring(0,6)=='/test/'){
        setStarted("reload")
        return "Are you sure"
      }
    };
    return () => {
      if(started=="reload"){
      submitQuiz()
      }
      window.removeEventListener("popstate", onBackButtonEvent);
    };
  }, []);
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

    setTimer({
      d: days,
      h: hours,
      m: minutes,
      s: seconds,
      situation: distance < 30000 ? "incorrect" : "un-attempted",
    });
    // If the count down is finished, write some text
    if (distance < 0) {
      clearInterval(x);
      setTimer(initTimer);
      submitQuiz();
    }
  }
  function submitQuiz() {
    fetch(CONF.basURL + "/quizbank/" + quizdata.id + "/evaluate", {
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
    <div>
      {loading ? (
        <Loading />
      ) : (
        <div>
          {started == false && (
            <QtInstruction data={instructions} start={setStarted} />
          )}
          {started && (
            <button className={"btn-round-1 float-right " + timer.situation}>
              {timer.h + ":" + timer.m + ":" + timer.s}
            </button>
          )}
          {started && nav.page === "section" && (
            <QtSection
              id={nav.sectionId}
              data={quizdata.quiz.sections[nav.sectionId]}
              prev={onPrev}
              next={onNext}
              navigate={onNavigate}
            />
          )}
          {started && nav.page === "question" && (
            <div>
              <div className="nav">
                <button className="btn-round-1" onClick={() => submitQuiz()}>
                  Finish
                </button>
              </div>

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

export default QtPage;
