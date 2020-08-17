import React, { useState } from "react";
import { addAttachment } from "../Qcutils";
import { qcState } from "../Qcutils";
import TextArea from "./TextArea";
function Attachment(props) {
  const [attachType, setAttachType] = useState("text");
  const [data, setData] = useState("text");
  const [caption, setCaption] = useState(null);
  console.log("sec desc", props.data);

  function addAttch() {
    props.data.attachments.push({
      type: attachType,
      data: data,
      caption: caption,
    });
    props.onUpdate(props.data);
    props.close();
  }

  return (
    <div className="center-hv-1">
      <div>
        <input
          type="radio"
          id="text"
          name="attch"
          value="text"
          onChange={(e) => setAttachType(e.target.value)}
          checked={attachType == "text"}
        />
        <label for="text">Text</label>
        <input
          type="radio"
          id="image"
          name="attch"
          value="image"
          onChange={(e) => setAttachType(e.target.value)}
          checked={attachType == "image"}
        />
        <label for="image">Image</label>

        <a className="close" onClick={props.close}>
          &times;
        </a>
      </div>

      <div className="vspace-0" />
      <TextArea
        type="text"
        placeholder={attachType == "image" ? "enter URL" : "Attachment text!"}
        updateText={setData}
        maxheight={300}
      />
      {attachType === "image" && (
        <div>
          <div className="display-t4-1">Or</div>
          <input type="file" id="q-logo-file" />
          <button className="btn-square-1"><label for="q-logo-file" >Upload</label></button>
          <input
            type="text"
            placeholder="caption"
            onChange={(e) => setCaption(e.target.value)}
            value={caption}
          />
        </div>
      )}
      <button className="btn-round-1 vspace-0" onClick={() => addAttch()}>
        Add
      </button>
    </div>
  );
}

export default Attachment;
