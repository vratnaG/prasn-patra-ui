import React from "react";
const _questionView = 0;
const _sectionView = 1;
const _explorerView = 2;
function QuestionItrator(props) {
  return (
    <div className="btn-psn-btm">
      <div className="space-btw">
        <button className="btn-square-1" onClick={() => props.prev()}
        disabled={props.slide==="start"}
        >
          <i className="fa fa-arrow-left" />
          Prev
        </button>
        <button
          className="btn-circle-1"
          onClick={() => props.navigate(_explorerView, 0, 0)}
        >
          <i className="fa fa-chevron-up" />
        </button>
        <button className="btn-square-1" onClick={() => props.next()}
        disabled={props.slide==="end"}
        >
          Next
          <i className="fa fa-arrow-right" />
        </button>
      </div>
    </div>
  );
}

export default QuestionItrator;
