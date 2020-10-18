import React from "react";
import Heading from "../Heading";
import Description from "../quiz_test/Description";

function GetAns(props) {
  return (<div>
    {(props.type === 'single-select-mcq' || props.type === 'multi-select-mcq') && props.data.map((value) => value.correctAnswer === "yes" ? <Description data={value.optionDescription} /> : null)}
    {(props.type === 'input-number' || props.type === 'input-text') && props.data[0].correctAnswer}
  </div>);
}
function AnsDesc(props) {
  console.log('check data', props);
  const answer = props.data.options;
  console.log('check ans', answer);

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
            <GetAns data={answer} type={props.data.type} />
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
