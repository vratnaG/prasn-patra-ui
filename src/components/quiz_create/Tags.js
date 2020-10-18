import React, { useState } from "react";

function Tags(props) {
  console.log("tags", props.data);
  const [tag, setTag] = useState("");
  function deleteTag(index) {
    let tags = props.data.filter((_, pos) => pos != index);
    props.onUpdate(tags);
  }

  function addTag(data) {
    console.log("add tag");
    let tags = [...props.data];
    tags.push(data);
    props.onUpdate(tags);
    console.log(tags);
    setTag("");
  }
  return (
    <div className="flex-raster-1">
      {props.data.map((item, index) => (
        <div className="tag-item-1">
          <label className="tag-text">{item}</label>
          <button onClick={() => deleteTag(index)}>
            <i className="fa fa-close" />
          </button>
        </div>
      ))}
      <div className="tag-item-1">
        <div className="nav">
          <input
            onChange={(e) => setTag(e.target.value)}
            value={tag}
            disabled={props.disabled ? true : false}
          />
          <button
            className="btn-circle-1"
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
