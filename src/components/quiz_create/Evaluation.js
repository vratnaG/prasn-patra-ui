import React from "react";
import { qcState } from "../../utilities/QuizCreateUtils";

function Evaluation(props) {
  const maxScore =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme.maxScore;
  const negMarkFraction =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme.negMarkFraction;
  const partialScore =
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme.partialScore;

  function updateEval(attr, value) {
    props.prasnPatra.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme[attr] = value;
    const newState = qcState(
      props.nav.page,
      props.nav.sectionId,
      props.nav.questionId,
      props.nav.optionId,
      props.prasnPatra
    );
    props.dispatch(newState);
  }
  return (
    <div>
      <div className="nav">
        <label> Negative Fraction </label>
        <input
          type="number"
          onChange={(e) => {
            updateEval("negMarkFraction", e.target.value);
          }}
          value={negMarkFraction}
        />
      </div>
      <div className="nav">
        <label> Partial Score</label>
        <input
          type="checkbox"
          onChange={(e) => {
            updateEval("partialScore", e.target.checked);
          }}
          checked={partialScore}
        />
      </div>
      <div className="nav">
        <label> Max Marks</label>
        <input
          type="number"
          onChange={(e) => {
            updateEval("maxScore", e.target.value);
          }}
          value={maxScore}
        />
      </div>
    </div>
  );
}

export default Evaluation;
