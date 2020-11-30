import React from "react";
const _questionView = 0;
const _sectionView = 1;
const _explorerView = 2;
function QuestionItrator(props) {
  return (
    <div id="test-question-iterator">
      <div
        id="pp-btn-secondary"
        onClick={() => props.prev()}
        disabled={props.slide === "start"}
      >
        <i className="fa fa-arrow-left" />
        Prev
      </div>
      <div id="pp-explorer">
        <div
          id="pp-btn-icon-primary"
          onClick={() => props.setExplorerView(true)}
        >
          <i className="fa fa-chevron-up" />
        </div>
      </div>
      <div
        id="pp-btn-secondary"
        onClick={() => props.next()}
        disabled={props.slide === "end"}
      >
        Next
        <i className="fa fa-arrow-right" />
      </div>
    </div>
  );
}

export default QuestionItrator;
