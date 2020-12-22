import React, { useState, useEffect } from "react";
import QtInstruction from "./quiz_test/QtInstruction";
import CONF from "../config.json";
import QtSection from "./quiz_test/QtSection";
import QtQuestion from "./quiz_test/QtQuestion";
import Explorer from "./quiz_test/Explorer";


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
function ExamRunner(props) {
  //console.log("exam runner", props.prasnPatra)

  const [timer, setTimer] = useState(initTimer);
  const [prasnPatra, setPrasnPatra] = useState(props.prasnPatra);
  const [started, setStarted] = useState(false);
  const [ppResponse, setResponse] = useState({});
  const [slide, setSlide] = useState("start");
  const [nav, setNav] = useState(initNav);
  const [timeOut, setTimeOut] = useState(false)
  const [explorerView, setExplorerView] = useState(false);
  // var countDownTime = 0;
  var _intervalId;
  let _startedAt = new Date();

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
      //console.log("cleaned");
    };
  }, [nav]);

 
  useEffect(() => {
    if (!started) return;
    _startedAt=new Date() 
    if (!prasnPatra.maxTimeSec) return;
    const countDownTime = new Date().getTime() + prasnPatra.maxTimeSec * 1000;
    const intervalId = setInterval(() => startTimer(countDownTime), 1000);
    _intervalId = intervalId;
    //console.log("interval id", intervalId);
    return () => {
      clearTimeout(_intervalId);
    };
  }, [started]);

  useEffect(() => {
    if(!timeOut) return;
    clearTimeout(_intervalId);
    submitQuiz()
    return () => {
      //console.log("cleaned")
    }
  }, [timeOut])
  // Update the count down every 1 second
  function startTimer(countDownTime) {
    // If the count down is finished, write some text
    //console.log("timer click");

    var now = new Date().getTime();
    // Find the distance between now and the count down date
    var distance = countDownTime - now;
    if (distance < 0) {
      //console.log("timed out")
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
    //console.log("submitting...", body)
    props.submit? props.submit(body, _startedAt):
    alert("submitted")
  }
  function saveResponse(qid, res) {
    let _ppResponse = { ...ppResponse };
    _ppResponse[qid] = res;
    setResponse(_ppResponse);
    //console.log("res", _ppResponse);
  }
  function onNext() {
    window.scroll(0,0);
    // document.getElementById('test-section-question').className ='animate-right';
    if (nav.page == _sectionView) {
      if(prasnPatra.sections[nav.sectionId].questions.length == 0 ){
        alert("No Question In this section")
        return
      }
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
    window.scroll(0,0);
    // document.getElementById('test-section-question').className ='animate-left';
    if (nav.page == _sectionView && nav.sectionId - 1 >= 0) {
      if(prasnPatra.sections[nav.sectionId-1].questions.length == 0 ){
        alert("No Question In this section")
        return
      }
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
    window.scroll(0,0);
    setNav({
      page: page,
      sectionId: sectionId,
      questionId: questionId,
    });
    setExplorerView(false);
  }
  return (
        <div>
          {started == false && (
            <QtInstruction data={prasnPatra.instructions} logo={prasnPatra.logo} start={()=>{prasnPatra.sections.length? setStarted(true): alert("No data available")}} />
          )}
          {started && !explorerView && nav.page === _sectionView && prasnPatra.sections.length && (
            <QtSection
              id={nav.sectionId}
              data={prasnPatra.sections[nav.sectionId]}
              prev={onPrev}
              next={onNext}
              navigate={onNavigate}
              submitQuiz={submitQuiz}
              startedAt={_startedAt}
              timer={timer}
              response={ppResponse}
              saveResponse={saveResponse}
              explorerdata={prasnPatra.sections}
              setExplorerView={setExplorerView}
              slide={slide}
              quesCount={prasnPatra.quesCount}
            />
          )}
          {started && !explorerView && nav.page === _questionView && (
            <div >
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
                startedAt={_startedAt}
                timer={timer}
                explorerdata={prasnPatra.sections}
                setExplorerView={setExplorerView}
                slide={slide}
                quesCount={prasnPatra.quesCount}
              />
            </div>
          )}
      
      {started && explorerView && (
        <Explorer
          data={prasnPatra.sections}
          nav={nav}
          navigate={onNavigate}
          response={ppResponse}
          setExplorerView={setExplorerView}
          quesCount={prasnPatra.quesCount}
        />
      )}
    </div>
  );
}

export default  ExamRunner;