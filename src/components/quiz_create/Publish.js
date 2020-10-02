import React, { useState, useEffect } from "react";
import Description from "./Description";
import Tags from "./Tags";
import DateTimePicker from "react-datetime-picker";
function Publish(props) {
  function setPrasnPatra(attr, value) {
    let prasnPatra = { ...props.prasnPatra };
    prasnPatra[attr] = value;
    props.dispatch({
      nav: props.nav,
      prasnPatra: prasnPatra,
    });
  }
  function back() {
    let nav = { ...props.nav };
    nav.page = "quiz";
    props.dispatch({
      nav: nav,
      prasnPatra: props.prasnPatra,
    });
  }
  function publishQuiz() {
    var pubConfirm = confirm("Sure! You can't edit this test in future once published!")
    if (!pubConfirm) return;

    props.syncQuiz({ type: "upload" }, props.prasnPatra.id)
    props.syncQuiz({ type: "publish" }, props.prasnPatra.id)
    setPrasnPatra("published", !props.prasnPatra.published)

  }
  return (
    <div>
      <div className="nav header-1">
        <button id="back_button" onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <button
          className="btn-round-1"
          onClick={() => props.syncQuiz({ type: "upload" }, props.prasnPatra.id)}
          disabled={props.prasnPatra.published}
        >
          save
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="display-t4-1">Instructions</div>
          <Description data={props.prasnPatra.instructions} onUpdate={(instr) => setPrasnPatra("instructions", instr)} />
          <div className="display-t4-1">Tags</div>
          <Tags data={props.prasnPatra.tags} onUpdate={(instr) => setPrasnPatra("tags", instr)} />
          <div className="vspace-0" />
          {/* <div className="nav">
            <label>Publish </label>{" "}
            <input
              type="checkbox"
              onChange={(e) => setPrasnPatra("published", e.target.checked)}
              checked={props.prasnPatra.published}
            />
          </div> */}
          <div className="nav">
            <label> Expire</label>{" "}
            <DateTimePicker
              onChange={(val) => setPrasnPatra("expire", val)}
              value={new Date(props.prasnPatra.expire)}
            />
          </div>
          <div className="nav">
            <label>Result</label>{" "}
            <DateTimePicker
              onChange={(val) => setPrasnPatra("scheduledResult", val)}
              value={new Date(props.prasnPatra.scheduledResult)}
            />
          </div>
          <button
            className="btn-round-1"
            onClick={publishQuiz}
          >
            {props.prasnPatra.published ? "Publish" : "Unpublish"}
          </button>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}

export default Publish;
