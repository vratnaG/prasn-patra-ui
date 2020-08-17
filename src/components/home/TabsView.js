import { Tabs, useTabState, usePanelState } from "../../utils/tabView";
import "../../styles/tab.css";
import QuizShelf from "./QuizShelf";
import QuizBank from "./QuizBank";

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

export default () => (
  <Tabs className="tabs">
    <div className="tab-buttons">
      <Tab>QuizShelf</Tab>
      <Tab>QuizBank</Tab>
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
);
