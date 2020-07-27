import React, {useState} from "react";
import { addAttachment } from "../Qcutils";
import { qcState } from "../Qcutils";

function Attachment(props) {
    const [attachType, setAttachType] = useState("text")
    const [data, setData] = useState("text")
    const [caption, setCaption] = useState(null)
    console.log("sec desc", props.data)

    function addAttch(){

        props.data.attachments.push({type: attachType, data: data, caption: caption})
        props.onUpdate(props.data)
        props.display(false)
    }

  return (
    <div >
      <input
        type="radio"
        id="text"
        name="attch"
        value="text"
        onChange={(e) => setAttachType(e.target.value)}
        checked={attachType=="text"}
      />
      <label for="text">Text</label>
      <input
        type="radio"
        id="image"
        name="attch"
        value="image"
        onChange={(e) => setAttachType(e.target.value)}
        checked={attachType=="image"}
      />
      <label for="image">Image</label>
      <div>
        <input
          type="text"
          placeholder={attachType == "image" ? "enter URL" : "Attachment text!"}
          onChange={(e)=>setData(e.target.value)}
        />
        {attachType === "image" && (
          <div>
            <br /> {"or"} <br />
            <input type="file" />
            <input type="text" placeholder="caption" onChange={(e)=> setCaption( e.target.value)} value={caption}/>
          </div>
        )}
      </div>
      <button onClick={()=>addAttch()}>Add</button>
    </div>
  );
}

export default Attachment;
