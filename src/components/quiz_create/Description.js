import React, { useState } from "react";
import Attachment from "./Attachment";
import TextArea from "./TextArea";
import Popup from "reactjs-popup";
import imgUrlResolver from "../../utilities/api";
import Markdown from "../markdown/Markdown";
function AttachmentList(props) {
  return props.data.map((item, index) => (
    <div>
      {item.type == "md_katex" && (
        <div className="txt-wrap">
          <div id="pp-btn-icon-secondary"  className="close" onClick={() => props.onDelete(index)}>
            <i className="fa fa-trash" />
          </div>
           <Markdown>{item.data}</Markdown>
           <div className="vspace-0"/>

          <div style={{border: "1px solid gray"}}>
          <TextArea
            value={item.data}
            updateText={(value) => {
               props.setAttchText(index, value); //console.log("text area", value),
            }}
            disabled={props.disabled ? true : false}
          />
          </div>
        </div>
      )}
      {item.type == "text" && (
        <div className="txt-wrap">
          <div id="pp-btn-icon-secondary"  className="close" onClick={() => props.onDelete(index)}>
            <i className="fa fa-trash" />
          </div>
          <TextArea
            value={item.data}
            updateText={(value) => {
               props.setAttchText(index, value); //console.log("text area", value),
            }}
            disabled={props.disabled ? true : false}
          />
        </div>
      )}
      {item.type == "image" && (
        <div className="img-wrap">
          <div id="pp-btn-icon-secondary" className="close" onClick={() => props.onDelete(index)}>
            <i className="fa fa-trash" />
          </div>
          <img className="attach-img-1" src={imgUrlResolver(item.data)} />
          <div className="caption"><input className="caption" onChange={(e)=>props.setAttchCaption(index, e.target.value)} value={item.caption}/></div>
        </div>
      )}
    </div>
  ));
}

function Description(props) {
  function deleteAttch(pos) {
    //console.log("deleting attch");
    let data = { ...props.data };
    const attachments = props.data.attachments.filter(
      (_, index) => index !== pos
    );
    data.attachments = attachments;
    props.onUpdate(data);
  }
  function setAttchText(pos, val) {
    //console.log("upadating attch");
    let data = { ...props.data };
    data.attachments[pos].data = val;
    props.onUpdate(data);
  }
  function setAttchCaption(pos, val) {
    //console.log("updating attch", props.data);
    let data = { ...props.data };
    data.attachments[pos].caption = val;
    props.onUpdate(data);
  }
  function setDescText(value) {
    //console.log("setting desc text");
    let data = { ...props.data };
    data.text = value;
    props.onUpdate(data);
    //console.log("data", data);
  }

  return (
    <div className="desc-body-1">
      <TextArea
        value={props.data.text}
        updateText={(value) => {
           setDescText(value) //console.log("text area", value),;
        }}
        disabled={props.disabled ? true : false}
      />
      <br />
      <AttachmentList
        data={props.data.attachments}
        onDelete={deleteAttch}
        setAttchText={setAttchText}
        setAttchCaption={setAttchCaption}
      />
      <div className="send-right">
      {props.disabled? null:<Popup
        trigger={
          
            <div
            id="pp-btn-icon-secondary"
            >
              <i className="fa fa-paperclip" aria-hidden="true" />
            </div>
        }
        modal={true}
        closeOnDocumentClick={true}
      >
        {(close) => (
          <Attachment
            data={props.data}
            onUpdate={props.onUpdate}
            close={close}
          />
        )}
      </Popup>}
      </div>
    </div>
  );
}

export default Description;
