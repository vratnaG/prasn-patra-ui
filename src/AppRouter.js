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
import Landing from "./components/onboarding/Landing";

import KeycloakProvider, {
  configureKeycloak,
  PrivateRoute,
  Login,
  Logout,
} from "react-router-keycloak";
import Loading from "./components/Loading";
import DemoPage from "./pages/DemoPage";

const KEYCLOAK_URL =
  "http://ec2-13-234-114-130.ap-south-1.compute.amazonaws.com";
const KEYCLOAK_REALM = "Prasn-Patra";
const KEYCLOAK_CLIENT_ID = "prasn-patra-ui-local";

function handleRefresh(token) {
  console.log(
    "Called every time the token is refreshed so you can update it locally",
    token
  );
}

// Initialize a keycloak instance that will be used in every sub-components
configureKeycloak(KEYCLOAK_URL, KEYCLOAK_REALM, KEYCLOAK_CLIENT_ID);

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
    <KeycloakProvider
      loginPath="/login"
      logoutPath="/logout"
      onRefresh={handleRefresh}
    >
      <Router>
        <Switch>
        <Route path="/demopage">
            <DemoPage/>
          </Route>
          <Route exact path="/landing" render={() => <Landing />} />
          <Route
            path="/login"
            render={(props) => <Login redirectTo={props.path} {...props} ><Loading/></Login>}
          />
          <Route
            path="/log-out"
            render={(props) => <Logout redirectTo="/landing" {...props} ><Loading/></Logout>}
          />
          <Route path="/language">
            <Language />
          </Route>
          <Route path="/discover/">
            <DiscoverPage />
          </Route>
          <Route path="/test/:quizId">
            <QtPage />
          </Route>
          <Route path="/detail/:quizId">
            <QuizDetailPage />
          </Route>
          <PrivateRoute path="/private" component={()=><QcNavigator />}/>
            
          <PrivateRoute exact path="/" component={()=> <TabsView />}/>

          <PrivateRoute path="/create/" component={()=>   <QcPage />}/>

          <PrivateRoute path="/edit/:quizId" component={()=><QcNavigator />}/>
        
          <PrivateRoute path="/result/:quizId" component={()=><TestResult />}/>
          
        </Switch>
      </Router>
    </KeycloakProvider>
  );
}

export default AppRouter;
