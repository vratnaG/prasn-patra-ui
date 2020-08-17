import React from "react";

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
      {props.data.map((item, i) => (
        <div>
          <div className="nav" onClick={() => props.navigate("section", i, 0)}>
            <button>Section {item.id}</button>
          </div>

          <div className="tag-body-1">
            {item.questions.map((ques, j) => (
              <div className="padding-1">
                <div
                  className="li-avatar-1"
                  onClick={() => props.navigate("question", i, j)}
                >
                  Q {ques.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Explorer;
