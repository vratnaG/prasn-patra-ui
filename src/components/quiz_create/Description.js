import React, { useState } from "react";
import "../../styles/popup.css";
import Attachment from "./Attachment";
function Description(props) {
  const [attch, setAttch] = useState(false);

  function deleteAttch(pos) {
    console.log("deleting attch");
    let data = { ...props.data };
    const attachments = props.data.attachments.filter(
      (_, index) => index !== pos
    );
    data.attachments = attachments;
    props.onUpdate(data);
  }
  function setDescText(value) {
    console.log("setting desc text");
    let data = { ...props.data };
    data.text = value;
    props.onUpdate(data);
    console.log("data", data);
  }
  return (
    <div>
      <input
        type="text"
        placeholder="Text"
        value={props.data.text}
        onChange={(e) => setDescText(e.target.value)}
      />
      {props.data.attachments.map((item, index) => (
        <div>
          {item.type == "text" && (
            <div width="100%">
              <input type="text" value={item.data} width="100%" />
              <button onClick={() => deleteAttch(index)}>Delete</button>
            </div>
          )}
          {item.type == "image" && (
            <div>
              <img src={item.data} width="300" />
              <br />
              <span>{item.caption}</span>
              <button onClick={() => deleteAttch(index)}>Delete</button>
            </div>
          )}
        </div>
      ))}
      <br />
      <button onClick={() => setAttch(true)}>Attachments</button>
      {attch && (
        <div className="popup">
          <button onClick={() => setAttch(false)}>close</button>
          <Attachment
            data={props.data}
            onUpdate={props.onUpdate}
            display={setAttch}
          />
        </div>
      )}
    </div>
  );
}

export default Description;
