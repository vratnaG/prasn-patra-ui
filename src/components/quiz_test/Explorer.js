import React from "react";

const _questionView = 0;
const _sectionView = 1;
const _explorerView = 2;

export function ExploreView(props) {
  function activeClass(questionId){
    // //console.log("active response", props.response)
    return props.response && props.response[questionId] && 
                props.response[questionId].length
                  ? "correct"
                  : "un-attempted"
  }
  function answered(){
    let count = 0;
    for(let questionId=1; questionId <= props.quesCount; questionId++ )
    if(props.response[questionId] && 
    props.response[questionId].length ){
      count += 1
    }
    return count
  }
  return (<div>
    {props.data.map((item, i) => (
      <div>
        <div className="vspace-0">
        Answered <label id="pp-tag-1">{answered()}</label> 
        Out of <label  id="pp-tag-2">{props.quesCount}</label>
        </div>
        
        <div className="test-exp-section" onClick={() => props.navigate(_sectionView, i, 0)}>
          <span >Section {item.id}: {item.description.text}</span>
        </div>

        <div className="flex-raster-1">
          {item.questions.map((ques, j) => (
            <div className="padding-1">
              <div
                id="btn-round"
                className={activeClass(ques.id)}
                onClick={() => props.navigate(_questionView, i, j)}
              >
                {ques.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>);
}
function Explorer(props) {
  //console.log("explorer", props.data);
  return (
    <div className="slide-up">
      <div id="home_tab_panel">
      <div
          id="pp-btn-icon-primary"
          className="float-right"
          onClick={() =>{
            //console.log("closeing explorer")
            props.setExplorerView(false)
          }
          }
        >
          <i className="fa fa-chevron-down" />
        </div>
      <div className="display-t4-1">
        Explorer{" "}
      </div>
      
      <ExploreView data={props.data} navigate={props.navigate} response={props.response} quesCount={props.quesCount}/>
    </div>
    </div>
  );
}

export default Explorer;