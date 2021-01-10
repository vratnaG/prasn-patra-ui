import React from "react";
import imgUrlResolver from '../../utilities/api';
import Markdown from '../markdown/Markdown';
function Description(props) {
  return (
    <div id="pp-description-view" >
      <div id="pp-desc-title" >{props.data.text}</div>
      {props.data.attachments.map((item, index) => (
        <div>
          {item.type == "md_katex" && (
            <div id="pp-desc-text">
              <Markdown>{item.data}</Markdown>
            </div>
          )}
          {item.type == "text" && (
            <div id="pp-desc-text">
              <p width="100%" >{item.data}</p>
            </div>
          )}
          {item.type == "image" && (
            <div id="pp-desc-image">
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
