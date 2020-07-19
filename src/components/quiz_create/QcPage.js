import React from "react";
import QcStart from "./QcStart";

function QcPage(props) {
  console.log("page", props.data);
  return (
    <div>
      <QcStart data={props.data} />
    </div>
  );
}

export default QcPage;
