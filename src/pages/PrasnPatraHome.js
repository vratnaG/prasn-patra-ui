import React, { useContext } from "react";
import { Tabs, useTabState, usePanelState } from "../utilities/tabView";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import QuizShelf from "../components/home/QuizShelf";
import setTheme from "../utilities/theme";
import imgUrlResolver from "../utilities/api";
import DiscoverPage from "./DiscoverPage";
import QuizBank from "../components/home/QuizBank";
import { UserContext } from "../PrasnPatraRoutes";
const Tab = ({ children }) => {
  const { isActive, onClick } = useTabState();
  // const isActive = usePanelState();
  return (
    <div
      onClick={onClick}
      className={isActive ? "header_tab active" : "header_tab"}
    >
      {children}
    </div>
  );
};

const Panel = ({ children }) => {
  const isActive = usePanelState();
  return isActive ? <div id="width100p">{children}</div> : null;
};

export default function PrasnPatraPage(props) {
  const { t } = useTranslation();
  const history = useHistory();
  const userProfile = useContext(UserContext)

  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };

  return (
    <div id="view">
      <Tabs>
        <div id="home_header">
          <div id="header_tabs">
            <Tab>
              <div ><i style={{color:"#1098f7"}} className="fa fa-book"/> 
                <label style={{color: "#1098f7"}}> Prasn</label><label style={{color: "grey"}}>Patra</label>
              </div>
            </Tab>
            <Tab><div ><i style={{color:"#00C2FF"}} className="fa fa-globe"/> {t("Discover")}</div></Tab>
            <Tab><div ><i style={{color:"#F9C40A"}} className="fa fa-wrench"/> {t("CreateYours")}</div></Tab>
          </div>
          <div id="header_profile" onClick={()=> history.push("/profile")}>
            <div>
              <img
                id="header_profile_logo"
                src={imgUrlResolver(userProfile.avatarUrl)}
              />
            </div>
            <label id="header_profile_text">{userProfile.name}</label>
          </div>
        </div>

        <div id="home_tab_panel">
          <Panel>
            <div className="home_tab_panel">
              <QuizShelf />
            </div>
          </Panel>
          <Panel>
            <div className="home_tab_panel">
              <DiscoverPage/>
            </div>
          </Panel>
          <Panel>
            <div className="home_tab_panel">
              <QuizBank/>
            </div>
          </Panel>
        </div>
      </Tabs>
      <div className="section-body">
        <div id="header">
          <button onClick={() => setTheme("dark")}>Theme</button>
        </div>
      </div>
    </div>
  );
}
