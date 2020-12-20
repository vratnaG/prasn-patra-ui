import React from "react";
import Description from "../quiz_test/Description";
import '../../styles/prasnpatratest.css'

function AnsOptions(props) {

  function activeClass(item){
    if(props.response[props.questionId]){
        if(props.questionType == "input-number" || props.questionType == "input-text"){
            if(props.response[props.questionId].includes(item.correctAnswer))return "correct"
            return "incorrect"
        }
        if(props.response[props.questionId].includes(item.id)){
            
            if(item.correctAnswer=='yes') return "correct"
            return "incorrect"
        }  
    }
    if(item.correctAnswer=='yes') return "n-correct"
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
      {(props.questionType == "input-number" || props.questionType == "input-text") && (
        <div>
          <div>Your Answer</div>
            <label
                className={"pp-test-option "+activeClass(props.data[0])}  
            >
                {props.response[props.questionId]}
            </label>
            <div className="vspace-0"/>
          <div>Correct Answer</div>
            <label
                className={"pp-test-option correct"}  
            >
                {props.data[0].correctAnswer}
            </label>
        </div>
        
      )}
      {props.questionType == "single-select-mcq" &&
        props.data.map((item, index) => (
          <div className={"pp-test-option "+ activeClass(item)} onClick={() => {onselect(item.id);}}>
            {activeClass(item) == 'n-correct' && <div className={"pp-btn-chosen"}></div>}
            {activeClass(item) != 'n-correct' && <div className={"pp-btn-chosen "+activeClass(item)}>
                 {activeClass(item) == 'correct' && <i className="fa fa-check"/>}
                 {activeClass(item) == 'incorrect' && <i className="fa fa-times"/>}
        </div> }          
            <Description data={item.optionDescription} />
          </div>
        ))}
      {props.questionType == "multi-select-mcq" &&
        props.data.map((item, index) => (
          <div className={"pp-test-option "+ activeClass(item)} onClick={() => {onselect(item.id);}}>
             {/* <div className="t4-3">Option {item.id}</div> */}
             {activeClass(item) == 'n-correct' && <div className={"pp-btn-chosen"}></div>}
             {activeClass(item) != 'n-correct' && <div className={"pp-btn-chosen "+activeClass(item)}>
                 {activeClass(item) == 'correct' && <i className="fa fa-check"/>}
                 {activeClass(item) == 'incorrect' && <i className="fa fa-times"/>}
             </div>}
              <Description data={item.optionDescription} />
          </div>
        ))}
    </div>
  );
}

export default AnsOptions;
