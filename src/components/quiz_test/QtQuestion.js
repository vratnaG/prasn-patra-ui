import React from "react";
import Description from "./Description";
import Options from "./Options";
import QuestionItrator from "./QuestionItrator";
import QuizTestTop from "./QuizTestTop";
import { ExploreView } from "./Explorer";
function QtQuestion(props) {
  return (
    <div>
      <QuizTestTop submitQuiz={props.submitQuiz} timer={props.timer} />
      <div id="test-container">
          {/* <div className="left-content"></div> */}
          <div id="test-section-tab" >

            <div id="test-section-header">
            <div className="t4-2">Question {props.data.id}</div>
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
            />
          </div>
      </div>
      <div className="vspace-1" />
    </div>
  );
}

export default QtQuestion;
