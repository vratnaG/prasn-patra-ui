import React from "react";
import Description from "./Description";
import QuestionItrator from "./QuestionItrator";
import QuizTestTop from "./QuizTestTop";
import { ExploreView } from "./Explorer";

function QtSection(props) {
  return (
    <div>
      <QuizTestTop submitQuiz={props.submitQuiz} timer={props.timer} startedAt={props.startedAt}/>
      <div id="test-container">
        {/* <div className="left-content"></div> */}
        <div id="test-section-tab">
          <div id="test-section-header">
            <div className="t4-2">
              Section {props.data.id}: {props.data.description.text}
            </div>
          </div>
          <div id="test-section-question">
            <Description data={props.data.description} />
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
    </div>
  );
}

export default QtSection;
