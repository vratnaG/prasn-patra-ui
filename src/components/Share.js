import React from 'react'
import {CopyToClipboard} from 'react-copy-to-clipboard';

const style = {
    height: "200px",
    overflow: "auto"
}
function Share(props) {
    const link = props.link
    return (
        <div style={style}>
            {props.message}
            <br/>
            <a href={link}>{link}</a>
            <button><i className="fa fa-copy"/></button>
        </div>
    )
}

export default Share
