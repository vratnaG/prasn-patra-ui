import React, { useState } from "react";
import TextArea from "./TextArea";
import CONF from '../../config.json';
import { useTranslation } from "react-i18next";

function Attachment(props) {
  const {t} = useTranslation();
  const [attachType, setAttachType] = useState("text");
  const [data, setData] = useState("text");
  const [caption, setCaption] = useState(null);
  console.log("sec desc", props.data);

  function uploadFile(evt) {
    var file = evt.target.files[0]
    var data = new FormData();
    data.append("file", file);
    data.append("filename", file.filename);
    var url = CONF.imgBaseURL;
    fetch(url, {
      method: 'POST',
      body: data
    })
    .then((response) => response.json())
    .then((data) => setData(data.url));
    
  }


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
      <button className="btn-circle-1 float-right" onClick={props.close}>X</button>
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
        <label for="image">{t("image")}</label>

        
          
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
          <input type="file" id="q-logo-file" onChange={(evt)=>uploadFile(evt)}/>
      <button className="btn-square-1"><label for="q-logo-file" >{t("upload")}</label></button>
          <input
            type="text"
            placeholder="caption"
            onChange={(e) => setCaption(e.target.value)}
            value={caption}
          />
        </div>
      )}
      <button className="btn-round-1 vspace-0" onClick={() => addAttch()}>
        {t("add")}
      </button>
    </div>
  );
}

export default Attachment;
