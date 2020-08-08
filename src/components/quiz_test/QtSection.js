import React from "react";
import Description from "./Description";

function QtSection(props) {
  return (
    <div>
        Section {props.data.id}:
      <Description data={props.data.description} />
      <button onClick={()=>props.prev()}>Prev</button>
      <button onClick={()=>props.next()}>Next</button>
    </div>
  );
}

export default QtSection;
