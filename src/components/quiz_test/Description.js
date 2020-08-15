import React from "react";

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
