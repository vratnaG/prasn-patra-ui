import React from "react";
import Description from "./Description";
import Options from "./Options";

function QtQuestion(props) {
  return (
    <div>
        Question {props.data.id}
      <Description data={props.data.questionDescription} />
      <div>
        <Options 
        data={props.data.options}
        type={props.data.type}
        response={props.response}
        saveResponse={props.saveResponse}
        questionId={props.data.id}
        />
      </div>
      <button onClick={()=>props.prev()}>Prev</button> <button onClick={()=>props.next()}>Next</button>
    </div>
  );
}

export default QtQuestion;
