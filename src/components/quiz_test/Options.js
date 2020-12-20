import React from "react";
import Description from "./Description";
import '../../styles/prasnpatratest.css'

function Options(props) {

  function activeClass(item){
    return props.response[props.questionId] &&
                props.response[props.questionId].includes(item.id)? "selected" :""
  }
  function onselect(id) {
    
    if (props.type == "multi-select-mcq" && props.response[props.questionId]) {
      //console.log("multi select type")
      if (props.response[props.questionId].includes(id)) {
        const response = props.response[props.questionId].filter((item)=> item!=id)
        props.saveResponse(props.questionId, response);
      } else {
        
        const response = [...props.response[props.questionId], id]
        props.saveResponse(props.questionId, response);
      }
    }else if(props.type == "single-select-mcq" && props.response[props.questionId] && props.response[props.questionId].includes(id)){
      props.saveResponse(props.questionId, []);
    }
    else{
      if(id) props.saveResponse(props.questionId, [id]);
      else props.saveResponse(props.questionId, []);
    }
  }
  return (
    <div id="pp-options-list">
      {props.questionType == "input-text" && (
        <div>
          <input
            className={"pp-test-option "+activeClass(props.data[0])} 
            type="text"
            placeholder="Enter Answer Here"
            onChange={(e) => onselect(e.target.value)}
            value={props.response[props.questionId]}
          />
        </div>
      )}
      {props.questionType == "input-number" && (
        <div>
          <div>Option</div>
          <input
            className={"pp-test-option "+activeClass(props.data[0])} 
            type="number"
            placeholder="Enter Answer Here"
            onChange={(e) => onselect(e.target.value)}
            value={props.response[props.questionId]}
          />
        </div>
      )}
      {props.questionType == "single-select-mcq" &&
        props.data.map((item, index) => (
          <div className={"pp-test-option "+ activeClass(item)} onClick={() => {onselect(item.id);}}>
            <div className={"pp-btn-chosen "+activeClass(item)}>{activeClass(item)? <i className="fa fa-check"/>:null}</div>           
            <Description data={item.optionDescription} />
          </div>
        ))}
      {props.questionType == "multi-select-mcq" &&
        props.data.map((item, index) => (
          <div className={"pp-test-option "+ activeClass(item)} onClick={() => {onselect(item.id);}}>
             {/* <div className="t4-3">Option {item.id}</div> */}
             <div className={"pp-btn-chosen "+activeClass(item)}>{activeClass(item)? <i className="fa fa-check"/>:null}</div> 
              <Description data={item.optionDescription} />
          </div>
        ))}
    </div>
  );
}

export default Options;
