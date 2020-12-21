import React from "react";

function Heading({ children }) {
  return (
    <div>
            <div className="vspace-1"/>

      <div className="test-exp-section" >
        <div className="title">{children}</div>
      </div>
      <div className="vspace-0"/>
    </div>
    
  );
}

export default Heading;
