import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useParams,
  useHistory,
} from "react-router-dom";
import QcNavigator from "./components/quiz_create/QcNavigator";
import QcPage from "./components/quiz_create/QcPage";
import TabsView from "./components/home/TabsView";
import QtPage from "./components/quiz_test/QtPage";
import TestResult from "./components/quiz_test/TestResult";
import DiscoverPage from "./components/discover/DiscoverPage";
import QuizDetailPage from "./components/discover/QuizDetailPage";
import Language from "./components/Language";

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
        <Route path="/language">
          <Language/>
        </Route>
        <Route path="/discover/">
          <DiscoverPage/>
        </Route>
        <Route path="/create/">
          <QcPage />
        </Route>
        <Route path="/edit/:quizId">
          <QcNavigator/>
        </Route>
        <Route path="/test/:quizId" >
          <QtPage/>
        </Route>
        <Route path="/feedback">
          <TabsView/>
        </Route>
        <Route path="/result/:quizId">
          <TestResult/>
        </Route>
        <Route path="/detail/:quizId">
          <QuizDetailPage/>
        </Route>
      </Switch>
    </Router>
  );
}

export default AppRouter;
