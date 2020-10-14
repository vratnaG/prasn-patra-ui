import React, { useState, useContext } from "react";
import CONF from "../config.json";
import Upload from "./Upload";
function EditLogoPopup(props) {
    var logoUrl = CONF.defaultLogo;
  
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
          onClick={() => {
            props.onUpdate(logoUrl);
            props.close();
          }}
        >
          Update
        </button>
        
        <div className="display-t4-1">Or</div>
        <Upload onSuccess={(val)=>{props.onUpdate(val); props.close()}}/>
      </div>
    );
  }
  export default(EditLogoPopup)