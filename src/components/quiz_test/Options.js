import React from "react";
import Description from "./Description";
import "../../styles/quiz.css";
function Options(props) {

    function onselect(id){
        if (props.type == 'single-select-mcq'){
            if (!props.response[props.questionId]){
                props.saveResponse(props.questionId, [id])
                return
            } 
            if(props.response[props.questionId][0]==id){
                props.saveResponse(props.questionId, [])
            }else{
                props.saveResponse(props.questionId, [id])
            }
        }
            
    }
  return (
    <div>
      {props.data.map((item, index) => (
        <div
          className={props.response[props.questionId] && props.response[props.questionId][0] == item.id ? "active" : "inactive"}
          onClick={() => {console.log("selected",item.id); console.log("res",props.response);onselect(item.id)}}
        >
          <div>
            Option {item.id}:<br />
            <Description data={item.optionDescription} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Options;
