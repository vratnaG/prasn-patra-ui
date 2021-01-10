import React, { useState } from "react";
import TextArea from "./TextArea";
import CONF from '../../config.json';
import { useTranslation } from "react-i18next";
import Upload from "../Upload";
import { useToasts } from "react-toast-notifications";

function Attachment(props) {
  const {t} = useTranslation();
  const [attachType, setAttachType] = useState("text");
  const [data, setData] = useState("");
  const [caption, setCaption] = useState(null);
  const [err, setErr] = useState(null);
  const { addToast } = useToasts();

  function tost(appearance, title, message) {
    // setProtected(true);
    addToast(
      <div>
        <div className="t4-3">{title}</div>
        {message}
      </div>,
      {
        appearance: appearance,
        autoDismiss: true,
      }
    );
  }

  function addAttch() {
    if(!data.length){
      tost("warning", "Can't Empty", "Required field"); 
      return
    }
    props.data.attachments.push({
      type: attachType,
      data: data,
      caption: caption,
    });
    props.onUpdate(props.data);
    props.close();
  }

  return (
    <div className="center-v-1">
      
      <div>
      <div id="pp-btn-icon-secondary" className="float-right" onClick={props.close}>X</div>
        <input
          type="radio"
          id="text"
          name="attch"
          value="text"
          onChange={(e) => setAttachType(e.target.value)}
          checked={attachType == "text"}
          disabled={props.disabled?true:false}
        />
        <label for="text">Text</label>
        <input
          type="radio"
          id="image"
          name="attch"
          value="image"
          onChange={(e) => setAttachType(e.target.value)}
          checked={attachType == "image"}
          disabled={props.disabled?true:false}
        />
        <label for="image">{t("image")}</label>
        <input
          type="radio"
          id="md_katex"
          name="attch"
          value="md_katex"
          onChange={(e) => setAttachType(e.target.value)}
          checked={attachType == "md_katex"}
          disabled={props.disabled?true:false}
        />
        <label for="text">MD-Tex</label>
      </div>

      <div className="vspace-0" />
      <TextArea
        type="text"
        placeholder={attachType == "image" ? "enter URL" : "Attachment text!"}
        updateText={setData}
        maxheight={300}
        disabled={props.disabled?true:false}
      />
      {attachType === "image" && (
        <div>
          <div className="display-t4-1">Or</div>
          <Upload onSuccess={setData}/>
          <input
            type="text"
            placeholder="caption"
            onChange={(e) => setCaption(e.target.value)}
            value={caption}
            disabled={props.disabled?true:false}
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
