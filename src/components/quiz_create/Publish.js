import React, { useState, useEffect } from "react";
import Description from "./Description";
import Tags from "./Tags";
import DateTimePicker from "react-datetime-picker";
function Publish(props) {

  function updateInstruction(value) {
    console.log("value", value);
    props.setInstruction(value);
    props.dispatch({
      nav: props.nav,
      quizdata: props.quizdata,
    });
  }

  function updateTags(value) {
    console.log(value);
    props.setTags({ tags: value });
  }

  function setPublish(attr, value) {
    let quizdata = { ...props.quizdata };
    quizdata[attr] = value;
    props.dispatch({
      nav: props.nav,
      quizdata: quizdata,
    });
  }
  function back() {
    let nav = { ...props.nav };
    nav.page = "quiz";
    props.dispatch({
      nav: nav,
      quizdata: props.quizdata,
    });
  }
  function publishQuiz(){
    var pubConfirm = confirm("Sure! You can't edit this test in future once published!")
    if(!pubConfirm) return;

    setPublish("published", !props.quizdata.published)
    props.syncQuiz({type: "upload"}, props.quizdata.id)
  }
  return (
    <div>
      <div className="nav header-1">
        <button id="back_button" onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <button
          className="btn-round-1"
          onClick={() => props.syncQuiz({type: "upload"}, props.quizdata.id)}
        >
          save
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="display-t4-1">Instructions</div>
          <Description data={props.instruction} onUpdate={updateInstruction} />
          <div className="display-t4-1">Tags</div>
          <Tags data={props.tags} onUpdate={updateTags} />
          <div className="vspace-0" />
          {/* <div className="nav">
            <label>Publish </label>{" "}
            <input
              type="checkbox"
              onChange={(e) => setPublish("published", e.target.checked)}
              checked={props.quizdata.published}
            />
          </div> */}
          <div className="nav">
            <label> Expire</label>{" "}
            <DateTimePicker
              onChange={(val) => setPublish("expire", val)}
              value={new Date(props.quizdata.expire)}
            />
          </div>
          <div className="nav">
            <label>Result</label>{" "}
            <DateTimePicker
              onChange={(val) => setPublish("scheduledResult", val)}
              value={new Date(props.quizdata.scheduledResult)}
            />
          </div>
          <button
          className="btn-round-1"
          onClick={publishQuiz}
        >
          {props.quizdata.published?"Publish":"Unpublish"}
        </button>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}

export default Publish;
