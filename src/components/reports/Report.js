import React, { useState } from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { DateUTC } from "../../utilities/api";
import Heading from "../Heading";
import AnsDesc from "./AnsDesc";

function ScoreCard(props) {
  const history = useHistory();
  console.log("explorer", props.report);
  const [detail, setdetail] = useState(false);
  function scoreClass(id) {
    console.log("id", id);
    if (!props.report.questionWise[id].attempted) return "un-attempted";
    if (
      props.report.questionWise[id].score ==
      props.report.questionWise[id].maxScore
    )
      return "correct";
    if (props.report.questionWise[id].score > 0) return "p-correct";
    return "incorrect";
  }
  function closeDetail() {
    setdetail(false);
  }
  function showDetail(data) {
    setdetail(data);
  }
  return (
    <div>
      {detail && <AnsDesc data={detail} close={closeDetail} />}
      {!detail && (
        <div>
          <div className="center-v-1">
          <div className="t4-3"><label>{DateUTC(props.report.finishedAt).toString().substr(0, 15)}</label></div>
          <div className="t4-3"><label>{DateUTC(props.report.finishedAt).toString().substr(15, 9)}</label></div>
          </div>
          <div className="vspace-1"/>
          <div className="center-h-1">
            <div className="flex-raster-1">
              <div id="score-card">
                <div>
                  <label className="t4-4">Marks Scored </label>
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <label className="t4-1">{props.report.totalScore}</label>
                </div>
              </div>
              <div id="score-card">
                <div>
                  <label className="t4-4">Max Score </label>
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <label className="t4-1">{props.report.totalMaxScore}</label>
                </div>
              </div>
              <div id="score-card">
                <div>
                  <label className="t4-4">Correct</label>
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <label className="t4-1"> {props.report.correct}</label>
                </div>
              </div>
              <div id="score-card">
                <div>
                  <label className="t4-4">Partial Correct</label>
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <label className="t4-1"> {props.report.partialCorrect}</label>
                </div>
              </div>
              <div id="score-card">
                <div>
                  <label className="t4-4">Attempted</label>
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <label className="t4-1"> {props.report.attempted}</label>
                </div>
              </div>
              <div id="score-card">
                <div>
                  <label className="t4-4">Total Questions </label>
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <label className="t4-1">{props.report.totalQuestion}</label>
                </div>
              </div>
            </div>
          </div>
          <div className="vspace-1"/>
          <div className="center-h-1">
            <div className="">
              <div className="flex-raster-1">
                <div id="color-card" className="correct padding-1">
                  <div>Correct</div>
                </div>
                <div id="color-card" className="p-correct padding-1">
                  <div>Partial Correct</div>
                </div>
                <div id="color-card" className="incorrect padding-1">
                  <div>Incorrect</div>
                </div>
                <div id="color-card" className="un-attempted padding-1">
                  <span>Unattempted</span>
                </div>
              </div>
            </div>
          </div>
          <Heading>Question Wise</Heading>
          {props.data.map((item, i) => (
            <div>
              <div className="test-exp-section">
                <div className="">
                  Section {i + 1}: {item.description.text}
                </div>
              </div>

              <div className="flex-raster-1">
                {item.questions.map((ques, j) => (
                  <div className="padding-1">
                    <div
                      id="btn-round"
                      className={scoreClass(ques.id)}
                      onClick={() => showDetail(ques)}
                    >
                    {ques.id}
                    </div>
                  </div>
                ))}
              </div>
              <div className="vspace-0"/>
            </div>
          ))}
          <div className="vspace-1" />
          <div className="vspace-1" />
        </div>
      )}
    </div>
  );
}

export default ScoreCard;
