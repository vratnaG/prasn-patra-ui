import React, { useState, useEffect, useContext } from "react";
import Loading from "../components/Loading";
import QtInstruction from "../components/quiz_test/QtInstruction";
import { useParams, useHistory } from "react-router";
import CONF from "../config.json";
import QtSection from "../components/quiz_test/QtSection";
import QtQuestion from "../components/quiz_test/QtQuestion";
import Explorer from "../components/quiz_test/Explorer";
import { UserContext } from "../routes";
import QuizKeyPage from "./QuizKeyRequired";

const _questionView = 0;
const _sectionView = 1;
const _explorerView = 2;

const initTimer = {
  d: "--",
  h: "--",
  m: "--",
  s: "--",
  flag: "yellow",
};

const initNav = {
  page: _sectionView,
  sectionId: 0,
  questionId: 0,
}
function QuizTestPage() {
  const userProfile = useContext(UserContext);
  const history = useHistory();
  const [isBackButtonClicked, setBackButtonPress] = useState(false);
  const [timer, setTimer] = useState(initTimer);
  const [prasnPatra, setPrasnPatra] = useState({ sections: [] });
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [ppResponse, setResponse] = useState({});
  const [isProtected, setProtected] = useState(false);
  const [slide, setSlide] = useState("start");
  const [nav, setNav] = useState(initNav);
  const [timeOut, setTimeOut] = useState(false)
  // var countDownTime = 0;
  let { quizId } = useParams();
  var _intervalId;
  function setQuizData(data) {
    setPrasnPatra(data);
    setLoading(false);
  }

  function disableNavDir() {
    let nSection = prasnPatra.sections.length;
    let nQuestion = -1;
    nSection
      ? (nQuestion = prasnPatra.sections[nSection - 1].questions.length)
      : 0;
    if (nav.page == _sectionView && nav.sectionId == 0) {
      setSlide("start");
      return;
    }
    if (nav.page == _questionView && nSection == nav.sectionId + 1 && nQuestion == nav.questionId + 1) {
      setSlide("end");
      return;
    }
    setSlide("NA");
  }

  useEffect(() => {
    disableNavDir();
    return () => {
      console.log("cleaned");
    };
  }, [nav]);
  useEffect(() => {
    const quizUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/prasn-patra-shelf/" +
      quizId +
      "/";

    fetch(quizUrl)
      .then((response) => {
        if (!response.ok) throw new Error(response.status);
        else return response.json();
      })
      .then((data) => {
        setPrasnPatra(data), setLoading(false);
      })
      .catch((error) => setProtected(true));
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

  useEffect(() => {
    if (!started || !prasnPatra.maxTimeSec) return;

    const countDownTime = new Date().getTime() + prasnPatra.maxTimeSec * 1000;
    const intervalId = setInterval(() => startTimer(countDownTime), 1000);
    _intervalId = intervalId;
    console.log("interval id", intervalId);
    return () => {
      clearTimeout(_intervalId);
    };
  }, [started]);

  useEffect(() => {
    if(!timeOut) return;
    clearTimeout(_intervalId);
    submitQuiz()
    return () => {
      console.log("cleaned")
    }
  }, [timeOut])
  // Update the count down every 1 second
  function startTimer(countDownTime) {
    // If the count down is finished, write some text
    console.log("timer click");

    var now = new Date().getTime();
    // Find the distance between now and the count down date
    var distance = countDownTime - now;
    if (distance < 0) {
      console.log("timed out")
      clearTimeout(_intervalId);
      setTimeOut(true)
    }
    // Time calculations for days, hours, minutes and seconds
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    let timeElapsed = distance / countDownTime;

    setTimer({
      d: days,
      h: hours,
      m: minutes,
      s: seconds,
      flag:
        timeElapsed > 0.9
          ? "incorrect"
          : timeElapsed > 0.7
          ? "yellow"
          : "correct",
    });
  }
  function submitQuiz() {
    const body =  {...ppResponse}
    console.log("submitting...", body)
    const evalUrl =
      CONF.baseUrl +
      "user/" +
      userProfile.profile.profile.userId +
      "/quizbank/" +
      prasnPatra.id +
      "/evaluate";

    fetch(evalUrl, {
      method: "POST",
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .then((data) => {
        console.log(data)
        history.push("/result/" + prasnPatra.id);
      });
  }
  function saveResponse(qid, res) {
    let _ppResponse = { ...ppResponse };
    _ppResponse[qid] = res;
    setResponse(_ppResponse);
    console.log("res", _ppResponse);
  }
  function onNext() {
    if (nav.page == _sectionView) {
      setNav({ page: _questionView, sectionId: nav.sectionId, questionId: 0 });
      return;
    }
    if (nav.page == _questionView) {
      let qlen = prasnPatra.sections[nav.sectionId].questions.length;

      if (nav.questionId + 1 < qlen) {
        setNav({
          page: _questionView,
          sectionId: nav.sectionId,
          questionId: nav.questionId + 1,
        });
        return;
      }

      let slen = prasnPatra.sections.length;
      if (nav.sectionId + 1 < slen) {
        setNav({
          page: _sectionView,
          sectionId: nav.sectionId + 1,
          questionId: nav.questionId,
        });
        return;
      }
    }
  }

  function onPrev() {
    if (nav.page == _sectionView && nav.sectionId - 1 >= 0) {
      let sectionId = nav.sectionId - 1;
      let questionId =
        prasnPatra.sections[nav.sectionId - 1].questions.length - 1;
      setNav({
        page: _questionView,
        sectionId: sectionId,
        questionId: questionId,
      });
      return;
    }
    if (nav.page == _questionView && nav.questionId - 1 >= 0) {
      setNav({
        page: nav.page,
        sectionId: nav.sectionId,
        questionId: nav.questionId - 1,
      });
      return;
    } else {
      setNav({
        page: _sectionView,
        sectionId: nav.sectionId,
        questionId: 0,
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
            <QtInstruction data={prasnPatra.instructions} start={setStarted} />
          )}
          {/* {started && (
              <QuizTestTop submitQuiz={submitQuiz} timer={timer} />
            )} */}
          {started && nav.page === _sectionView && (
            <QtSection
              id={nav.sectionId}
              data={prasnPatra.sections[nav.sectionId]}
              prev={onPrev}
              next={onNext}
              navigate={onNavigate}
              submitQuiz={submitQuiz}
              timer={timer}
              explorerdata={prasnPatra.sections}
              slide={slide}
            />
          )}
          {started && nav.page === _questionView && (
            <div>
              <QtQuestion
                data={
                  prasnPatra.sections[nav.sectionId].questions[nav.questionId]
                }
                response={ppResponse}
                saveResponse={saveResponse}
                prev={onPrev}
                next={onNext}
                navigate={onNavigate}
                submitQuiz={submitQuiz}
                timer={timer}
                explorerdata={prasnPatra.sections}
                slide={slide}
              />
            </div>
          )}
        </div>
      )}
      {started && nav.page === _explorerView && (
        <Explorer
          data={prasnPatra.sections}
          nav={nav}
          navigate={onNavigate}
          response={ppResponse}
        />
      )}
    </div>
  );
}

export default QuizTestPage;
