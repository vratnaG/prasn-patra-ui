import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useParams,
  useHistory,
} from "react-router-dom";
import ReduxPage from "./components/ReduxPage";
import QcPage from "./components/quiz_create/QcPage";
import TabsView from "./components/home/TabsView";

function BlogPost() {
  let { slug } = useParams();
  let history = useHistory();
  function handleClick() {
    history.push("/edit/5f1df08ffe90e6274067b125");
  }

  return (
    <button type="button" onClick={handleClick}>
      Go home
    </button>
  );
}

function AppRouter() {
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <TabsView />
        </Route>
        <Route path="/create/">
          <QcPage />
        </Route>
        <Route path="/edit/:quizId">
          <ReduxPage />
        </Route>
      </Switch>
    </Router>
  );
}

export default AppRouter;
