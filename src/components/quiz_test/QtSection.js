import React from "react";
import Description from "./Description";
import QuestionItrator from "./QuestionItrator";
import QuizTestTop from "./QuizTestTop";
import { ExploreView } from "./Explorer";

function QtSection(props) {
  return (
    <div>
      <div className="header-1">
        <QuizTestTop submitQuiz={props.submitQuiz} timer={props.timer} />
      </div>
      <div className="content-container">
        <div className="main-content">
          <div className="display-t4-1">Section {props.data.id}</div>
          <Description data={props.data.description} />
          <QuestionItrator
            prev={props.prev}
            next={props.next}
            navigate={props.navigate}
            slide={props.slide}
            setExplorerView={props.setExplorerView}
          />
        </div>
        <div className="right-content-ques-panel">
          <ExploreView
            data={props.explorerdata}
            navigate={props.navigate}
            response={props.response}
          />
        </div>
      </div>
    </div>
  );
}

export default QtSection;
