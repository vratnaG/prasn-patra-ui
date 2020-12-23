import React from "react";
import Heading from "../Heading";
import Description from "../quiz_test/Description";
import AnsOptions from "./AnsOptions";

function AnsDesc(props) {
  // console.log("check data", props.response);
  const answer = props.data.options;
  //console.log("check ans", answer);
  function correct_answers(options) {
    let ans = [];
    for (const [key, value] of Object.entries(options)) {
      //console.log(key, value);
      if (value.correctAnswer == "yes") {
        ans.push(value.id);
      }
    }
    return ans;
  }

  return (
    <div>
      <div id="pp-btn-icon-secondary" onClick={() => props.close()}>
        X
      </div>
      <div id="home_tab_panel">
        <div
          className="home_tab_panel"
          style={{ display: "flex", flexDirection: "column" }}
        >
          <h1>
            <div className="flex-space-around">
              <i className="fa fa-arrow-left" onClick={props.prevQues} />
              <div className="t4-2">Question {props.data.id}</div>
              <i className="fa fa-arrow-right" onClick={props.nextQues} />
            </div>
          </h1>
          <div className="vspace-0" />
          <div>
            Scored{" "}
            <label id="pp-tag-1">
              {props.questionWise[props.data.id].score || "0"}
            </label>{" "}
            {" out of "}
            <label id="pp-tag-2">
              {props.questionWise[props.data.id].maxScore}
            </label>
          </div>
          <Description data={props.data.questionDescription} />
          <AnsOptions
            data={props.data.options}
            type={props.data.type}
            response={props.response}
            saveResponse={() => console.log("ok")}
            questionId={props.data.id}
            questionType={props.data.type}
          />
          <Heading>Answer Description</Heading>
          <Description data={props.data.answerDescription} />
        </div>
      </div>
    </div>
  );
}

export default AnsDesc;
