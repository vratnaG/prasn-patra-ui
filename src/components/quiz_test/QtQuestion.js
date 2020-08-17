import React from "react";
import Description from "./Description";
import Options from "./Options";

function QtQuestion(props) {
  return (
    <div>
      <div className="display-t4-1">Question {props.data.id}</div>
      <Description data={props.data.questionDescription} />
      <div>
        <Options
          data={props.data.options}
          type={props.data.type}
          response={props.response}
          saveResponse={props.saveResponse}
          questionId={props.data.id}
          questionType={props.data.type}
        />
      </div>
      <div className="vspace-1" />
      <div className="space-btw btn-psn-btm">
        <button className="btn-square-1" onClick={() => props.prev()}><i className="fa fa-arrow-left" />Prev</button>
        <button className="btn-circle-1" onClick={() => props.navigate("explorer", 0, 0)}><i className="fa fa-chevron-up" /></button>
        <button className="btn-square-1" onClick={() => props.next()}>Next<i className="fa fa-arrow-right" /></button>
      </div>
    </div>
  );
}

export default QtQuestion;
