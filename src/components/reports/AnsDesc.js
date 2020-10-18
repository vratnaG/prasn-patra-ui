import React from "react";
import Heading from "../Heading";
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
            <Heading>Question Description</Heading>
            <Description data={props.data.questionDescription} />
            <Heading>Correct Answer</Heading>
            <Heading>Answer Description</Heading>
            <Description data={props.data.answerDescription} />
          </div>
          <div className="right-content"></div>
        </div>
      </div>
    </div >
  );
}

export default AnsDesc;
