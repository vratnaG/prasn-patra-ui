import React, {
  createContext,
  useState,
  useMemo,
  useContext,
  cloneElement,
  isValidElement,
} from "react";

import useConstant from "use-constant";
import { getQueryStringValue, setQueryStringValue } from "./queryString";

const TabsState = createContext();
const Elements = createContext();

export const Tabs = ({ state: outerState, children }) => {
  const activePannel = getQueryStringValue('view') && getQueryStringValue('view') === 'quiz_bank' ? 1 : 0;
  const innerState = useState(activePannel);
  const elements = useConstant(() => ({ tabs: 0, panels: 0 }));
  const state = outerState || innerState;

  return (
    <Elements.Provider value={elements}>
      <TabsState.Provider value={state}>{children}</TabsState.Provider>
    </Elements.Provider>
  );
};

export const useTabState = () => {
  const [activeIndex, setActive] = useContext(TabsState);
  activeIndex === 1 ? setQueryStringValue("view", "quiz_bank") : setQueryStringValue("view", "quiz_shelf");
  const elements = useContext(Elements);

  const tabIndex = useConstant(() => {
    const currentIndex = elements.tabs;
    elements.tabs += 1;

    return currentIndex;
  });

  const onClick = useConstant(() => () => setActive(tabIndex));

  const state = useMemo(
    () => ({
      isActive: activeIndex === tabIndex,
      onClick,
    }),
    [activeIndex, onClick, tabIndex]
  );

  return state;
};

export const usePanelState = () => {
  const [activeIndex] = useContext(TabsState);
  const elements = useContext(Elements);

  const panelIndex = useConstant(() => {
    const currentIndex = elements.panels;
    elements.panels += 1;

    return currentIndex;
  });

  return panelIndex === activeIndex;
};

export const Tab = ({ children }) => {
  const state = useTabState();

  if (typeof children === "function") {
    return children(state);
  }

  return isValidElement(children) ? cloneElement(children, state) : children;
};

export const Panel = ({ active, children }) => {
  const isActive = usePanelState();

  return isActive || active ? children : null;
};
