import React, { useReducer } from "react";
import CONF from "../config.json";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import QcNavigator from "../pages/QuizEditPage";
import QcPage from "../pages/QuizCreatePage";
import TabsView from "../pages/HomePage";
import QtPage from "../pages/QuizTestPage";
import TestResult from "../pages/QuizReportPage";
import DiscoverPage from "../pages/DiscoverPage";
import QuizDetailPage from "../components/discover/QuizDetailPage";
import Language from "../pages/LanguagePage";
import IntroPage from "../pages/IntroPage";

import KeycloakProvider, {
  configureKeycloak,
  PrivateRoute,
  Login,
  Logout,
} from "react-router-keycloak";
import Loading from "../components/Loading";
import DemoPage from "../pages/DemoPage";
import ProfileWrap from "../components/ProfileWrap";
import ProfilePage from "../pages/ProfilePage";

export const UserContext = React.createContext();

const initialState = {
  username: "unknown",
  profile: null,
};

const reducer = (state, action) => {
  console.log("user context dispatch:", action);
  switch (action.type) {
    case "username":
      return { username: action.data, profile: state.profile };
    case "profile":
      return { username: state.username, profile: action.data };
    default:
      break;
  }
  return state;
};



function handleLogoutSuccess() {
  // clear user context
  console.log("Logout Success");
}

// Initialize a keycloak instance that will be used in every sub-components
configureKeycloak(
  CONF.KEYCLOAK_URL,
  CONF.KEYCLOAK_REALM,
  CONF.KEYCLOAK_CLIENT_ID
);

function AppRouter() {
  const [user, dispatch] = useReducer(reducer, initialState);

  function handleRefresh(token) {
    console.log(
      "Called every time the token is refreshed so you can update it locally",
      token
    );
  }
  
  function handleLoginSuccess(token) {
    console.log("Login Success", token);
  
    const username = JSON.parse(atob(token.split(".")[1])).preferred_username;
    console.log("username: ", username);
    dispatch({type:"username", data: username})
  
  }


  return (
    <KeycloakProvider
      loginPath="/login"
      logoutPath="/logout"
      onRefresh={handleRefresh}
    >
      <UserContext.Provider
        value={{ profile: user, profileDispatch: dispatch }}
      >
        <Router>
          <Switch>
            <Route path="/demopage">
              <DemoPage />
            </Route>

            <Route exact path="/info" render={() => <IntroPage />} />

            <Route
              path="/login"
              render={(props) => (
                <Login
                  redirectTo={props.path}
                  {...props}
                  onSuccess={handleLoginSuccess}
                >
                  <Loading />
                </Login>
              )}
            />

            <Route
              path="/log-out"
              render={(props) => (
                <Logout
                  redirectTo="/info"
                  {...props}
                  onSuccess={handleLogoutSuccess}
                >
                  <Loading />
                </Logout>
              )}
            />

            <Route path="/language">
              <Language />
            </Route>

            <Route path="/discover">
              <DiscoverPage />
            </Route>

            <Route path="/test/:quizId">
              <QtPage />
            </Route>

            <Route path="/detail/:quizId">
              <QuizDetailPage />
            </Route>

            <PrivateRoute
              exact
              path="/"
              component={() => (
                <ProfileWrap>
                  <TabsView />
                </ProfileWrap>
              )}
            />

            <PrivateRoute
              path="/profile"
              component={() => (
                  <ProfilePage />
              )}
            />

            <PrivateRoute
              path="/create"
              component={() => (
                <ProfileWrap>
                  <QcPage />
                </ProfileWrap>
              )}
            />

            <PrivateRoute
              path="/edit/:quizId"
              component={() => (
                <ProfileWrap>
                  <QcNavigator />
                </ProfileWrap>
              )}
            />

            <PrivateRoute
              path="/result/:quizId"
              component={() => (
                <ProfileWrap>
                  <TestResult />
                </ProfileWrap>
              )}
            />
          </Switch>
        </Router>
      </UserContext.Provider>
    </KeycloakProvider>
  );
}

export default AppRouter;
