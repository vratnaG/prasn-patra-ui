import React from "react";
import Description from "../quiz_test/Description";
function AnsDesc(props) {
  return (
    <div className="top-start">
      <div className="nav"> 
        <button onClick={() => props.close()}>
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <div className="display-t4-1">Question Description</div>
      <Description data={props.data.questionDescription} />
      <div className="display-t4-1">Answer Description</div>
      <Description data={props.data.answerDescription} />
    </div>
  );
}

export default AnsDesc;
