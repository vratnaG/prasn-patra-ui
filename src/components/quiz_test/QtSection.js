import React from "react";
import Description from "./Description";

function QtSection(props) {
  return (
    <div>
      <div className="display-t4-1">Section {props.data.id}</div>
      <Description data={props.data.description} />

      <div className="btn-psn-btm">
        <div className="space-btw">
          <button className="btn-square-1" onClick={() => props.prev()}>
            <i className="fa fa-arrow-left" />
            Prev
          </button>
          <button
            className="btn-circle-1"
            onClick={() => props.navigate("explorer", 0, 0)}
          >
            <i className="fa fa-chevron-up" />
          </button>
          <button className="btn-square-1" onClick={() => props.next()}>
            Next
            <i className="fa fa-arrow-right" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default QtSection;
