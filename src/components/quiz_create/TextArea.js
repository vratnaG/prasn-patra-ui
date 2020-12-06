import React, { useEffect, useRef, useState } from "react";

const defaultStyle = {
  display: "block",
  overflow: "hidden",
  resize: "none",
  fontFamily: "inherit",
  fontSize: "inherit",
  color: "inherit",
  width: "100%"
  // color: "mediumSpringGreen",
  // backgroundColor: "mediumSpringGreen"
};

const TextArea = ({ style = defaultStyle, ...etc }) => {
  const props = { ...etc };
  const textareaRef = useRef(null);
  const [currentValue, setCurrentValue] = useState(props.value); // you can manage data with it

  useEffect(() => {
    textareaRef.current.style.height = "0px";
    const scrollHeight = textareaRef.current.scrollHeight;
    textareaRef.current.style.height = props.maxheight
      ? scrollHeight < props.maxheight
        ? scrollHeight + "px"
        : props.maxheight + "px"
      : scrollHeight + "px";
  }, [currentValue]);

  return (
    <textarea
      ref={textareaRef}
      style={style}
      value={props.value}
      placeholder={
        props.placeholder ? props.placeholder : "Add Description Text"
      }
      onChange={(e) => {
        setCurrentValue(e.target.value);
        props.updateText(e.target.value);
      }}
      disabled={props.disabled}
    />
  );
};

export default TextArea;
