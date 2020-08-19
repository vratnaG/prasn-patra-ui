import React from "react";
import Description from "./Description";
import "../../styles/quiz.css";

function Options(props) {
  function onselect(id) {
    if (!props.response[props.questionId] || props.type == "single-select-mcq") {
      props.saveResponse(props.questionId, [id]);
      return;
    }
    if (props.type == "multi-select-mcq") {
      
      if (props.response[props.questionId].includes(id)) {
        const response = props.response[props.questionId].filter((item)=> item!=id)
        props.saveResponse(props.questionId, response);
      } else {
        console.log("multi select type")
        const response = [...props.response[props.questionId], id]
        props.saveResponse(props.questionId, response);
      }
    }
  }
  return (
    <div>
      {props.questionType == "input-text" && (
        <div>
          <div className="t4-3">Option</div>
          <input
            type="text"
            placeholder="Enter Answer Here"
            onChange={(e) => onselect(e.target.value)}
          />
        </div>
      )}
      {props.questionType == "input-number" && (
        <div>
          <div className="t4-3">Option</div>
          <input
            type="number"
            placeholder="Enter Answer Here"
            onChange={(e) => onselect(e.target.value)}
          />
        </div>
      )}
      {props.questionType == "single-select-mcq" &&
        props.data.map((item, index) => (
          <div className="li-body-1" onClick={() => {onselect(item.id);}}>
             {/* <div className="t4-3">Option {item.id}</div> */}
            <div
              className={
                props.response[props.questionId] &&
                props.response[props.questionId][0] == item.id
                  ? "active-1"
                  : "inactive-1"
              }
              onClick={() => {
                console.log("selected", item.id);
                console.log("res", props.response);
                onselect(item.id);
              }}
            />
           
            <div className="li-content-1">
              <Description data={item.optionDescription} />
            </div>
          </div>
        ))}
      {props.questionType == "multi-select-mcq" &&
        props.data.map((item, index) => (
          <div className="li-body-1" onClick={() => {onselect(item.id);}}>
             {/* <div className="t4-3">Option {item.id}</div> */}
            <div
              className={
                props.response[props.questionId] &&
                props.response[props.questionId].includes(item.id)
                  ? "active-1"
                  : "inactive-1"
              }
              onClick={() => {
                onselect(item.id);
              }}
            />
           
            <div className="li-content-1">
              <Description data={item.optionDescription} />
            </div>
          </div>
        ))}
    </div>
  );
}

export default Options;
