import React from 'react'
import {CopyToClipboard} from 'react-copy-to-clipboard';
import FaconButton from './FaconButton';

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
            <CopyToClipboard text={link}><button ><i className="fa fa-copy"/></button></CopyToClipboard>
            
        </div>
    )
}

export default Share
