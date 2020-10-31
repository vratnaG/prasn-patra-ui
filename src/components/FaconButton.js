import React from "react";

function FaconButton(props) {
    return (
        <div onClick={props.onClick}>
            <button>
                <i className={props.facon} aria-hidden="true" />
            </button>
            <label className="caption">{props.title}</label>
        </div>
    );
}

export default FaconButton;
