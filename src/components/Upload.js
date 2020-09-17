import React, { useState } from 'react'
import CONF from "../config.json";

function Upload(props) {
    var logoUrl = CONF.defaultLogo;
    const [isUploading, setIsUploading] = useState(false)

    function uploadFile(evt) {
        setIsUploading(true)
        var file = evt.target.files[0]
        var data = new FormData();
        data.append("file", file);
        data.append("filename", "qt.jpg");
        var url = CONF.imgBaseURL;
        fetch(url, {
            method: 'POST',
            body: data
        })
            .then((response) => response.json())
            .then((data) => { setIsUploading(false); props.onSuccess(data.url) });

    }



    return (
        <div className="center-v-1">
            {isUploading && <div className="fa-3x spin"><i className="fa fa-spinner" /></div>}
            {!isUploading && <div><input type="file" id="q-logo-file" onChange={(e) => uploadFile(e)} />
                {props.for ? <button><label htmlFor="q-logo-file" > {props.for}</label></button> : <button className="btn-square-1">
                    <label htmlFor="q-logo-file" > Upload</label>
                </button>}
            </div>
            }
        </div>
    );
}

export default Upload
