import React, { useReducer } from "react";
import CONF from "../config.json";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import QcNavigator from "../pages/PrasnPatraEdit";
import QuizCreatePage from "../pages/PrasnPatraCreate";
import TabsView from "../pages/HomePage";
import QuizTestPage from "../pages/PrasnPatraTest";
import TestResult from "../pages/PrasnPatraScoreCard";
import DiscoverPage from "../pages/DiscoverPage";
import QuizDetailPage from "../components/discover/QuizDetailPage";
import Language from "../pages/LanguagePage";
import IntroPage from "../pages/IntroPage";
import { DefaultToast } from 'react-toast-notifications';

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
import QuizKeyPage from "../pages/PrasnPatraKeyRequired";
import { ToastProvider } from "react-toast-notifications";
import FeedbackPage from "../pages/FeedbackPage";
import StatsPage from "../pages/StatsPage";
import PrasnPatraOverView from "../pages/PrasnPatraDetail";

export const UserContext = React.createContext();

const initialState = {
  username: "unknown",
  profile: null,
};

const reducer = (state, action) => {
  //console.log("user context dispatch:", action);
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

export const MyCustomToast = ({ children, ...props }) => (
  <div style={{ maxWidth: "350px" }}><DefaultToast {...props}>
    {children}
  </DefaultToast></div>
);
// Initialize a keycloak instance that will be used in every sub-components
configureKeycloak(
  CONF.KEYCLOAK_URL,
  CONF.KEYCLOAK_REALM,
  CONF.KEYCLOAK_CLIENT_ID
);

function AppRouter() {
  const [user, dispatch] = useReducer(reducer, initialState);

  function handleRefresh(token) {
    sessionStorage.setItem("token", token)
    //console.log(
    //   "Called every time the token is refreshed so you can update it locally",
    //   token
    // );
  }

  function handleLoginSuccess(token) {
    sessionStorage.setItem("token", token)
    const username = JSON.parse(atob(token.split(".")[1])).preferred_username;
    //console.log("username: ", username);
    // sessionStorage.setItem("username", "guest")
    const _profile = localStorage.getItem(username)
    //console.log("_profile: ", _profile);
    const profile = _profile ? JSON.parse(_profile) : null
    dispatch({ type: "username", data: username });
    profile ? dispatch({ type: "profile", data: profile }) : null
    //console.log("Login Success", token);

  }

  function handleLogoutSuccess() {
    // clear user context
    //console.log("clearing local storage", user);
    localStorage.removeItem(user.username)
    //console.log("Logout Success");
  }


  return (
    <ToastProvider autoDismissTimeout={2000} components={{ Toast: MyCustomToast }}>
      <KeycloakProvider
        loginPath="/login"
        logoutPath="/logout"
        onRefresh={handleRefresh}
      >
        <UserContext.Provider
          value={{ profile: user, dispatch: dispatch }}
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

              <PrivateRoute path="/discover"
                component={() => (
                  <ProfileWrap>
                    <DiscoverPage />
                  </ProfileWrap>)}
              />

              <Route path="/detail/:ppId">
                <QuizDetailPage />
              </Route>
              <PrivateRoute
                exact
                path="/test/:ppId"
                component={() => (
                  <ProfileWrap>
                    <QuizTestPage />
                  </ProfileWrap>
                )}
              />
              <PrivateRoute
                exact
                path="/feedback/test/:ppId"
                component={() => (
                  <ProfileWrap>
                    <FeedbackPage />
                  </ProfileWrap>
                )}
              />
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
                exact
                path="/overview/:ppId"
                component={() => (
                  <ProfileWrap>
                    <PrasnPatraOverView/>
                  </ProfileWrap>
                )}
              />
              <PrivateRoute
                exact
                path="/key/:ppId"
                component={() => <QuizKeyPage />}
              />
              <PrivateRoute path="/profile" component={() => <ProfilePage />} />

              <PrivateRoute
                path="/create"
                component={() => (
                  <ProfileWrap>
                    <QuizCreatePage />
                  </ProfileWrap>
                )}
              />

              <PrivateRoute
                path="/edit/:ppId"
                component={() => (
                  <ProfileWrap>
                    <QcNavigator />
                  </ProfileWrap>
                )}
              />

              <PrivateRoute
                path="/result/:ppId"
                component={() => (
                  <ProfileWrap>
                    <TestResult />
                  </ProfileWrap>
                )}
              />
              <PrivateRoute
                path="/stats/:ppId"
                component={() => (
                  <ProfileWrap>
                    <StatsPage />
                  </ProfileWrap>
                )}
              />
            </Switch>
          </Router>
        </UserContext.Provider>
      </KeycloakProvider>
    </ToastProvider>
  );
}

export default AppRouter;
