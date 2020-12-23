import React from "react";

function Heading({ children }) {
  return (
    <div>
            <div className="vspace-1"/>

      <div className="test-exp-section" >
        <h3>{children}</h3>
      </div>
      <div className="vspace-0"/>
    </div>
    
  );
}

export default Heading;
