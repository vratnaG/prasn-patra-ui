import React from "react";

function FaconButton(props) {
    return (
        <div onClick={props.onClick}>
            <button id={props.primary? "pp-btn-icon-primary": "pp-btn-icon-secondary"}>
                <i className={props.facon} aria-hidden="true" />
            </button>
            <label className="caption">{props.title}</label>
        </div>
    );
}

export default FaconButton;
