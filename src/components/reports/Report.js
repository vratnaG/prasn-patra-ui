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
    console.log("id", id)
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
          <div className="center-h-1">
            <div className="summary-card">
              <div className="nav t4-2">
                <label>Marks Scored </label>
                <label>{props.report.totalScore}</label>
              </div>
              <div className="nav t4-2">
                <label>Maximum Score </label>
                <label>{props.report.totalMaxScore}</label>
              </div>
              <div className="nav t4-2">
                <label>Correct</label>
                <label> {props.report.correct}</label>
              </div>
              <div className="nav t4-2">
                <label>Partial Correct</label>
                <label> {props.report.partialCorrect}</label>
              </div>
              {/* <div>Incorrect {props.report.attempted}</div> */}
              <div className="nav t4-2">
                <label>Attempted</label>
                <label> {props.report.attempted}</label>
              </div>
              <div className="nav t4-2">
                <label>Un-Attempted</label>
                <label> {props.report.unAttempted}</label>
              </div>
              <div className="nav t4-2">
                <label>Total Questions </label>
                <label>{props.report.totalQuestion}</label>
              </div>
              <div className="nav t4-2">
                <label>Time </label>
                <label>{DateUTC(props.report.finishedAt).toLocaleDateString()}{" "}{DateUTC(props.report.finishedAt).toLocaleTimeString()}</label>
              </div>
            </div>
          </div>
          <Heading>Question Wise</Heading>
          {props.data.map((item, i) => (
            <div>
              <div
                className="nav"
              >
                <div className="title">Section {i+1}</div>
              </div>

              <div className="flex-raster-1">
                {item.questions.map((ques, j) => (
                  <div className="padding-1">
                    <div
                      className={scoreClass(ques.id) + " square-round-1"}
                      onClick={() => showDetail(ques)}
                    >
                      Q {ques.id}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="vspace-1" />
          <Heading>Colour Code</Heading>
          <div className="center-h-1">
            <div className="color-card">
              <div className="tab-body-1">
                <div className="nav padding-1">
                  <div className="btn-circle-1 correct"> </div>
                  <div className="t4-2">Correct</div>
                </div>
                <div className="nav padding-1">
                  <div className="btn-circle-1 p-correct"> </div>
                  <div className="t4-2">Partial Correct</div>
                </div>
                <div className="nav padding-1">
                  <div className="btn-circle-1 incorrect"> </div>
                  <div className="t4-2">Incorrect</div>
                </div>
                <div className="nav padding-1">
                  <div className="btn-circle-1 un-attempted"> </div>
                  <div className="t4-2">Not Attempted</div>
                </div>
              </div>
            </div>
          </div>
          <div className="vspace-1" />
        </div>
      )}
    </div>
  );
}

export default ScoreCard;
