import React, { useEffect, useState } from "react";

function QuizTestTop(props) {
  const [mm, setmm] = useState("00");
  const [hh, sethh] = useState("00");
  const [ss, setss] = useState("00");
  function pad0(item) {
    let text = String(item);
    if (text.length == 1) {
      text = "0" + text;
    }
    return text;
  }
  function setTime() {
    var msec = new Date().getTime() - props.startedAt.getTime();
    var hh = Math.floor(msec / 1000 / 60 / 60);
    msec -= hh * 1000 * 60 * 60;
    var mm = Math.floor(msec / 1000 / 60);
    msec -= mm * 1000 * 60;
    var ss = Math.floor(msec / 1000);
    // //console.log(hh,mm,ss)
    sethh(pad0(hh));
    setmm(pad0(mm));
    setss(pad0(ss));
  }
  useEffect(() => {
    const intervalID = setInterval(() => setTime(), 1000);
    return () => {
      clearInterval(intervalID);
    };
  }, []);
  return (
    <div id="home_header">
      <div className="nav">
        <div
          id="pp-btn-primary"
          onClick={() => {
            confirm("Are You sure want to submit!") ? props.submitQuiz() : null;
          }}
        >
          Finish
        </div>
        <div id="pp-btn-secondary-">
          <div>Time Left</div>
          <div>
            {pad0(props.timer.h)}:{pad0(props.timer.m)}:{pad0(props.timer.s)}
          </div>
        </div>
        <div  >
          <div>Time</div>
          <div >
            {hh}:{mm}:{ss}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizTestTop;
