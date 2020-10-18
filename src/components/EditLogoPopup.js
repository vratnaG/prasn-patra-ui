import React, { useState, useContext } from "react";
import { useToasts } from "react-toast-notifications/dist/ToastProvider";
import CONF from "../config.json";
import Upload from "./Upload";
function EditLogoPopup(props) {
    var logoUrl = "";
    const {addToast} = useToasts();
    function tost(appearance, title, message){
        addToast(<div>
          <div className="t4-3">{title}</div>
          {message}
        </div>,
        {
          appearance: appearance,
          autoDismiss: true,
        }
      );}
    

    function updateUrl(){
        if(!logoUrl.length){
            tost("warning", "Cant Empty", "Url is required");
              return;
            }
        props.onUpdate(logoUrl);
        props.close();
    }
  
    return (
      <div className="center-v-1">
        <a className="close" onClick={props.close}>
          &times;
        </a>
        <input
          type="text"
          placeholder={"enter URL"}
          onChange={(e) => {
            logoUrl = e.target.value;
          }}
        />
        <div className="vspace-0"/>
        <button
          className="btn-round-1"
          onClick={updateUrl}
        >
          Update
        </button>
        
        <div className="display-t4-1">Or</div>
        <Upload onSuccess={(val)=>{logoUrl = val; updateUrl();props.close()}}/>
      </div>
    );
  }
  export default(EditLogoPopup)