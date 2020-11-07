import React from "react";
import Description from "./Description";
import Options from "./Options";
import QuestionItrator from "./QuestionItrator";
import QuizTestTop from "./QuizTestTop";
import { ExploreView } from "./Explorer";

function QtQuestion(props) {
  return (
    <div>
      <div className="header-1">
        <QuizTestTop submitQuiz={props.submitQuiz} timer={props.timer} />
      </div>
      <div className="content-container">
        {/* <div className="left-content"></div> */}
        <div id={props.slide} className="wrapper main-content">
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
        </div>
        <div className="right-content-ques-panel">
          <ExploreView
            data={props.explorerdata}
            navigate={props.navigate}
            response={props.response}
          />
        </div>
      </div>
      <div className="vspace-1" />
      <QuestionItrator
        prev={props.prev}
        next={props.next}
        navigate={props.navigate}
        slide={props.slide}
        setExplorerView={props.setExplorerView}
      />
    </div>
  );
}

export default QtQuestion;
