import React from "react";


export function ExploreView(props) {
  function activeClass(questionId){
    console.log("active response", props.response)
    return props.response && props.response[questionId] && 
                props.response[questionId].length
                  ? "primary"
                  : ""
  }
  return (<div>
    {props.data.map((item, i) => (
      <div>
        <div className="nav" onClick={() => props.navigate("section", i, 0)}>
          <span className="t4-2">Section {item.id}</span>
        </div>

        <div className="flex-raster-1">
          {item.questions.map((ques, j) => (
            <div className="padding-1">
              <div
                className={"square-round-1 "+activeClass(ques.id)}
                onClick={() => props.navigate("question", i, j)}
              >
                Q {ques.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>);
}
function Explorer(props) {
  console.log("explorer", props.data);
  return (
    <div className="slide-up">
      <div className="display-t4-1">
        Explorer{" "}
        <button
          className="btn-circle-1 float-right"
          onClick={() =>
            props.navigate(
              "question",
              props.nav.sectionId,
              props.nav.questionId
            )
          }
        >
          X
        </button>
      </div>
      <ExploreView data={props.data} navigate={props.navigate} response={props.response}/>
    </div>
  );
}

export default Explorer;