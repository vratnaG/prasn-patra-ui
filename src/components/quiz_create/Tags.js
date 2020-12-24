import React, { useState } from "react";

function Tags(props) {
  //console.log("tags", props.data);
  const [tag, setTag] = useState("");
  function deleteTag(index) {
    let tags = props.data.filter((_, pos) => pos != index);
    props.onUpdate(tags);
  }

  function addTag(data) {
    //console.log("add tag");
    if (!data) return
    let tags = [...props.data];
    tags.push(data);
    props.onUpdate(tags);
    //console.log(tags);
    setTag("");
  }
  return (
    <div className="flex-raster-1">
      {props.data.map((item, index) => (
        <div className="tag-item-1">
          <label id={"pp-tag-"+(index%3)}>{item}</label>
          <button onClick={() => deleteTag(index)}>
            <i className="fa fa-close" />
          </button>
        </div>
      ))}
      <div className="tag-item-1">
        <div className="center-h-1">
          <input
            id="pp-tag-0"
            style={{width: "80px"}}
            onChange={(e) => setTag(e.target.value)}
            value={tag}
            disabled={props.disabled ? true : false}
          />
          <button
            // id="pp-btn-icon-secondary"
            onClick={() => addTag(tag)}
            disabled={props.disabled ? true : false}
          >
            <i className="fa fa-plus" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tags;
