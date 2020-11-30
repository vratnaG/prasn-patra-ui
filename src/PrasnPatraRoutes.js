import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { ToastProvider } from "react-toast-notifications/dist/ToastProvider";
import { DefaultToast } from 'react-toast-notifications';
import PrasnPatraPage from "./pages/PrasnPatraPage";
import TestResult from "./pages/QuizReportPage";
import QuizEditPage from "./pages/QuizEditPage";
import StatsPage from "./pages/StatsPage";
import QuizCreatePage from "./pages/QuizCreatePage";
import PrasnPatraTest from "./pages/PrasnPatraTest";
import ProfilePage from "./pages/ProfilePage";



export const MyCustomToast = ({ children, ...props }) => (
  <div style={{maxWidth: "350px"}}><DefaultToast {...props}>
    {children}
  </DefaultToast></div>
);
function PrasnPatraRoutes() {
  return (
    <ToastProvider autoDismissTimeout={2000} components={{ Toast: MyCustomToast }}>
    <Router>
      <Switch>
        <Route exact path="/">
          <PrasnPatraPage/>
        </Route>
        <Route path="/test/:quizId">
          <PrasnPatraTest/>
        </Route>
        <Route path="/result/:quizId">
          <TestResult/>
        </Route>
        <Route path="/edit/:quizId">
          <QuizEditPage/>
        </Route>
        <Route path="/stats/:ppId">
          <StatsPage/>
        </Route>
        <Route path="/create">
          <QuizCreatePage/>
        </Route>
        <Route path="/profile">
          <ProfilePage/>
        </Route>
      </Switch>
    </Router>
    </ToastProvider>
  );
}

export default PrasnPatraRoutes;
