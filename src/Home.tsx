import React from "react";
import NavBar from "./others/NavBar";
import TabsView from "./others/TabsView";
import "./home.css";
import SimpleNavBar from "./other/Lab/SimpleNavBar";
import TitlePage from "./other/Lab/TitlePage";
import QcStart from "./components/quiz_create/QcStart";
import QcPage from "./components/quiz_create/QcPage";
import QbStatisticsPage from "./components/home/QbStatisticPage";
import ReduxPage from "./components/ReduxPage";

function Home() {
  return (
    // <div className="home">
    //   {/* <div>
    //     <NavBar />
    //   </div>
    //   <div>
    //     <TabsView />
    //   </div> */}
    //   <SimpleNavBar />
    // </div>
    //
    <div>
      {/* <QbStatisticsPage /> */}
      <ReduxPage />
    </div>
  );
}

export default Home;
