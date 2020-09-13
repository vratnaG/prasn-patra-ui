import React from "react";
import Description from "../quiz_test/Description";
function AnsDesc(props) {
  return (
    <div>
      <div className="top-start">
        <div className="header-1 nav">
          <button onClick={() => props.close()}>
            <i className="fa fa-chevron-left" />
          </button>
        </div>
        <div className="content-container">
          <div className="left-content"></div>
          <div className="main-content">
            <div className="display-t4-1">Question Description</div>
            <Description data={props.data.questionDescription} />
            <div className="display-t4-1">Answer Description</div>
            <Description data={props.data.answerDescription} />
          </div>
          <div className="right-content"></div>
        </div>
      </div>
    </div >
  );
}

export default AnsDesc;
