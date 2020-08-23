import React from "react";
import Demo from "../components/Demo";

function DemoPage() {
  return (
    <div>
      <div className="display-t4-1">Demo Page</div>
      <Demo initcount={9} initcount1={6}/>
    </div>
  );
}

export default DemoPage;
