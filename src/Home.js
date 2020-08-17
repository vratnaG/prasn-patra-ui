import React from "react";
import ReduxPage from "./components/ReduxPage";
import AppRouter from "./AppRouter";

function Home() {
  return (
    <div className="root">
      <div className="root-l"><AppRouter /></div>
      <div className="root-r"><img src="http://picsum.photos/600"/></div>
    </div>
  );
}

export default Home;
