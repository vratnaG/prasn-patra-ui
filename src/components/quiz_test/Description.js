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
              <img src={imgUrlResolver(item.data)} width="300" />
              <br />
              <span>{item.caption}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Description;
