import { Tabs, useTabState, usePanelState } from "../../utils/tabView";
import "../../styles/tab.css";
import QuizShelf from "./QuizShelf";
import QuizBank from "./QuizBank";
import { useTranslation } from "react-i18next";
import TranslationService from "../../services/TranslationService";
import PpLogo from "../../assets/PpLogo";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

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
  const { t } = useTranslation();
  const history = useHistory();
  return (
    <div>
      <div className="nav">
        <button onClick={() => setLanguage("hi")}>
        <img width="20px" height="20px" src="/favicon.svg" />
        </button>
        <div className="t4-2">प्रश्न पत्र</div>
        <button onClick={() => history.push("/language")}>
          <i className="fa fa-language" />
        </button>
      </div>
      <Tabs className="tabs">
        <div className="tab-buttons">
          <Tab>{t("quiz_shelf")}</Tab>
          <Tab>{t("quiz_bank")}</Tab>
        </div>
        <div className="tab-content ">
          <Panel>
            <QuizShelf />
          </Panel>
          <Panel>
            <QuizBank />
          </Panel>
        </div>
      </Tabs>
    </div>
  );
};
