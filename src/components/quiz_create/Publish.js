import React, { useState, useEffect } from "react";
import Description from "./Description";
import Tags from "./Tags";
// import DateTimePicker from "react-datetime-picker";
import DateTimePicker from "@bit/nexxtway.react-rainbow.date-time-picker";
import Heading from "../Heading";
import { DateUTC } from "../../utilities/api";
function Publish(props) {
  //console.log("Result", props.prasnPatra.scheduledResult)
  //console.log("Result", new Date(props.prasnPatra.scheduledResult))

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
    var pubConfirm = confirm(
      "Sure! You can't edit this test in future once published!"
    );
    if (!pubConfirm) return;

    props.syncQuiz({ type: "upload" }, props.prasnPatra.id);
    props.syncQuiz({ type: "publish" }, props.prasnPatra.id);
  }
  return (
    <div>
      <div id="home_header" className="nav header-1">
        <button id="back_button" onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <button
          id="pp-btn-icon-secondary"
          onClick={() =>
            props.syncQuiz({ type: "upload" }, props.prasnPatra.id)
          }
          disabled={props.prasnPatra.published}
        >
          <i  className="fa fa-save" />
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className="main-content">
          <Heading>Instructions </Heading>
          <Description
            data={props.prasnPatra.instructions}
            onUpdate={(instr) => setPrasnPatra("instructions", instr)}
            disabled={props.disabled?true:false}
          />
          <Heading>Tags</Heading>
          <Tags
            data={props.prasnPatra.tags}
            onUpdate={(instr) => setPrasnPatra("tags", instr)}
            disabled={props.disabled?true:false}
          />
          <Heading>Publish</Heading>
          <div className="rainbow-p-horizontal_xx-large ">
            <DateTimePicker
              minDate={new Date()}
              label="Expire"
              onChange={(val) => setPrasnPatra("expire", val)}
              value={DateUTC(props.prasnPatra.expire)}
              disabled={props.disabled?true:false}
            />
          </div>
          <div className="rainbow-p-horizontal_xx-large ">
            <DateTimePicker
              minDate={new Date()}
              label="Result"
              onChange={(val) => setPrasnPatra("scheduledResult", val)}
              value={DateUTC(props.prasnPatra.scheduledResult)}
              disabled={props.disabled ? true : false}
            />
          </div>
          <div className="vspace-1" />
          <button
            id="pp-btn-primary"
            onClick={publishQuiz}
            disabled={props.disabled ? true : false}
          >
            {"Publish"} <i className="fa fa-send" />
          </button>
        </div>
        <div className="right-content"></div>
      </div>
      <div className="footer-1 nav">
        <div>Prasn Patra</div>
        <div>v0.0.1</div>
      </div>
    </div>
  );
}

export default Publish;
