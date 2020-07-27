import React, { useState } from "react";

function Tags(props) {
  console.log("tags",props.data);
  const [tag, setTag] = useState("")
  function deleteTag(index) {
    let tags =  props.data.filter((_, pos)=>pos!=index)
    props.onUpdate(tags);
  }

  function addTag(data) {
    console.log("add tag");
    let tags = [...props.data];
    tags.push(data);
    props.onUpdate(tags);
    console.log(tags);
    setTag("")
  }
  return (
    <div>
      Tags
      <br />
      {
      
      props.data.map((item, index) => 
        <div>
            {index}
            {" "}
            {item}
          <button onClick={() => deleteTag(index)}>delete</button>
        </div>
      )}
      <input onChange={(e) => ( setTag(e.target.value))} value={tag}/>
      <button onClick={() => addTag(tag)}>add</button>
    </div>
  );
}

export default Tags;
