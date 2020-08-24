import React from "react";
import { qcState } from "../../utilities/QuizCreateUtils";

function Evaluation(props) {
  const maxScore =
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme.maxScore;
  const negMarkFraction =
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme.negMarkFraction;
  const partialScore =
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme.partialScore;

  function updateEval(attr, value) {
    props.quizdata.quiz.sections[props.nav.sectionId].questions[
      props.nav.questionId
    ].evaluationScheme[attr] = value;
    const newState = qcState(
      props.nav.page,
      props.nav.sectionId,
      props.nav.questionId,
      props.nav.optionId,
      props.quizdata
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
