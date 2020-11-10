import { Tabs, useTabState, usePanelState } from "../utilities/tabView";
import "../styles/tab.css";
import QuizShelf from "../components/home/QuizShelf";
import QuizBank from "../components/home/QuizBank";
import { useTranslation } from "react-i18next";
import TranslationService from "../services/TranslationService";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { UserContext } from "../routes";
import { useContext } from "react";
import SummaryCard from "../components/home/SummaryCard";
import { Language } from "./LanguagePage";
import { setQueryStringValue } from "../utilities/queryString";
import { Modal } from "bootstrap";
import Heading from "../components/Heading";
// import { Tabs, Tab } from "react-bootstrap";


function setLanguage(lang) {
  TranslationService.initLang(lang);
}
const Tab = ({ children }) => {
  const { isActive, onClick } = useTabState();
  // const isActive = usePanelState();
  return (
    <button onClick={onClick} className={isActive ? "btn active" : "btn"}>
      {children}
    </button>
  );
};

const Panel = ({ children }) => {
  const isActive = usePanelState();
  return isActive ? <div>{children}</div> : null;
};

export default () => {
  const userProfile = useContext(UserContext);
  const { t } = useTranslation();
  const history = useHistory();
  return (
    <div className="page-container">
      <div className="nav header-1">
        <div >
          <img className="logo" src="/favicon.svg" />
        </div>
        <div className="t4-2">प्रश्न पत्र</div>
        <button
          className="btn-round-1"
          onClick={() => history.push("/profile")}
        >
          {userProfile.profile.profile.name} <i className="fa fa-user" />
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className="main-content">
          <Tabs className="tabs">
            <div className="tab-buttons">
              <Tab >{t("quiz_shelf")}</Tab>
              <Tab >{t("quiz_bank")}</Tab>
            </div>
            <div className="tab-content ">
              <Panel>
                <div className="vspace-0" />
                <SummaryCard for={"prasn-patra-shelf/"} />
                <QuizShelf />
              </Panel>
              <Panel>
                <div className="vspace-0" />
                <SummaryCard for={"prasn-patra/"} />
                <QuizBank />
              </Panel>
            </div>
          </Tabs>
        </div>
        <div className="right-content"></div>
      </div>
      <div className=" center-v-1">
        <Language />
      </div>
    </div>
  );
};
