import React from "react";

function Description(props) {
  return (
    <div>
      <span>{props.data.text}</span>
      {props.data.attachments.map((item, index) => (
        <div>
          {item.type == "text" && (
            <div width="100%">
              <input type="text" value={item.data} width="100%" />
              
            </div>
          )}
          {item.type == "image" && (
            <div>
              <img src={item.data} width="300" />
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
