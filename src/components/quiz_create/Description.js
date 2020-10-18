import React, { useState } from "react";
import Attachment from "./Attachment";
import TextArea from "./TextArea";
import Popup from "reactjs-popup";
import imgUrlResolver from "../../utilities/api";
function AttachmentList(props) {
  return props.data.map((item, index) => (
    <div>
      {item.type == "text" && (
        <div className="txt-wrap">
          <button className="close" onClick={() => props.onDelete(index)}>
            <i className="fa fa-trash" />
          </button>
          <TextArea
            value={item.data}
            updateText={(value) => {
              console.log("text area", value), props.setAttchText(index, value);
            }}
            disabled={props.disabled ? true : false}
          />
        </div>
      )}
      {item.type == "image" && (
        <div className="img-wrap">
          <button className="close" onClick={() => props.onDelete(index)}>
            <i className="fa fa-trash" />
          </button>
          <img className="attach-img-1" src={imgUrlResolver(item.data)} />
          <span className="caption">{item.caption}</span>
        </div>
      )}
    </div>
  ));
}

function Description(props) {
  function deleteAttch(pos) {
    console.log("deleting attch");
    let data = { ...props.data };
    const attachments = props.data.attachments.filter(
      (_, index) => index !== pos
    );
    data.attachments = attachments;
    props.onUpdate(data);
  }
  function setAttchText(pos, val) {
    console.log("deleting attch");
    let data = { ...props.data };
    data.attachments[pos].data = val;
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
    <div className="desc-body-1">
      <TextArea
        value={props.data.text}
        updateText={(value) => {
          console.log("text area", value), setDescText(value);
        }}
        disabled={props.disabled ? true : false}
      />
      <br />
      <AttachmentList
        data={props.data.attachments}
        onDelete={deleteAttch}
        setAttchText={setAttchText}
      />
      {props.disabled? null:<Popup
        trigger={
          <div className="send-right">
            <button
              className="btn-circle-1"
            >
              <i class="fa fa-paperclip" aria-hidden="true" />
            </button>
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
  );
}

export default Description;
