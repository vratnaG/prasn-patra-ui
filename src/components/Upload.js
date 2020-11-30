import axios from "axios";
import React, { useState } from "react";
import CONF from "../config.json";

const _ready = 0;
const _uploading = 1;
const _uploaded = 2;
const _failed = 3;
function Upload(props) {
  const [status, setStatus] = useState(_ready);

  function uploadFile(evt) {
    setStatus(_uploading);
    var file = evt.target.files[0];
    var data = new FormData();
    data.append("file", file);
    data.append("filename", "qt.jpg");
    var url = CONF.imgBaseURL;
    axios
      .post(url, data)
      .then((response) => {
        setStatus(_failed);
        props.onSuccess(response.data.url);
      })
      .catch((err) => setStatus(_failed));
  }

  return (
    <div>
      {status == _uploading && (
        <div className="fa-3x spin">
          <i className="fa fa-spinner" />
        </div>
      )}
      <div className="nav">
        {status != _uploading && (
          <div>
            <input
              type="file"
              id="q-logo-file"
              onChange={(e) => uploadFile(e)}
            />
            {props.for ? (
              <button>
                <label htmlFor="q-logo-file"> {props.for}</label>
              </button>
            ) : (
              <button className="btn-square-1">
                <label htmlFor="q-logo-file"> Upload</label>
              </button>
            )}
          </div>
        )}
        {status == _uploaded && <i className="fa fa-check-circle" />}
        {status == _failed && <i className="fa fa-exclamation-circle" />}
      </div>
    </div>
  );
}

export default Upload;
