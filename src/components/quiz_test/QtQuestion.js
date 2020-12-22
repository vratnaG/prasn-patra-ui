import React from "react";
import Description from "./Description";
import Options from "./Options";
import QuestionItrator from "./QuestionItrator";
import QuizTestTop from "./QuizTestTop";
import { ExploreView } from "./Explorer";
function QtQuestion(props) {
  function neg() {
    return (
      props.data.evaluationScheme.maxScore *
      props.data.evaluationScheme.negMarkFraction
    );
  }
  function duration() {
    if (props.data.evaluationScheme.maxTimeSec) {
      const min = parseInt(props.data.evaluationScheme.maxTimeSec / 60);
      const sec = props.data.evaluationScheme.maxTimeSec - min * 60;
      return min + ":" + sec;
    }
    return "--:--";
  }
  return (
    <div>
      <QuizTestTop submitQuiz={props.submitQuiz} timer={props.timer} startedAt={props.startedAt}/>
      <div id="test-container">
        {/* <div className="left-content"></div> */}
        <div id="test-section-tab">
          <div id="test-section-header">
            <div className="nav">
              <div>
              <div>Question {props.data.id}</div>
              <div>{props.data.type}</div>
              </div>
              <div>
                <div>
                  <div>
                    Marks
                  </div>
                  <div >
                    <label id="pp-tag-1">+ {props.data.evaluationScheme.maxScore}</label>
                    <label id="pp-tag-0">- {neg()}</label>
                  </div>

                </div>
              </div>
            </div>
          </div>
          <div id="test-section-question">
            <Description data={props.data.questionDescription} />
            <Options
              data={props.data.options}
              type={props.data.type}
              response={props.response}
              saveResponse={props.saveResponse}
              questionId={props.data.id}
              questionType={props.data.type}
            />
          </div>
          <div id="test-question-iterator">
            <QuestionItrator
              prev={props.prev}
              next={props.next}
              navigate={props.navigate}
              slide={props.slide}
              setExplorerView={props.setExplorerView}
            />
          </div>
        </div>
        <div id="test-ques-explorer">
          <ExploreView
            data={props.explorerdata}
            navigate={props.navigate}
            response={props.response}
            quesCount={props.quesCount}
          />
        </div>
      </div>
      <div className="vspace-1" />
    </div>
  );
}

export default QtQuestion;
