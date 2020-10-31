import React from "react";
import imgUrlResolver from '../../utilities/api';

function Description(props) {
  return (
    <div>
      <p>{props.data.text}</p>
      {props.data.attachments.map((item, index) => (
        <div>
          {item.type == "text" && (
            <div width="100%">
              <p width="100%" >{item.data}</p>
            </div>
          )}
          {item.type == "image" && (
            <div>
              <img className="attach-img-1" src={imgUrlResolver(item.data)}  />
              <br />
              <span className="caption">{item.caption}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Description;
