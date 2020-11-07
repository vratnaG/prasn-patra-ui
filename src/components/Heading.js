import React from "react";

function Heading({ children }) {
  return (
    <div>
      <div className="vspace-1" />
      <div className="display-label">
        <div className="t4-2">{children}</div>
        {/* <div className="line"></div>{" "} */}
      </div>
      <div className="vspace-0" />
    </div>
  );
}

export default Heading;
