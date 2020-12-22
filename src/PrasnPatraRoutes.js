import React, { useEffect, useReducer } from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { ToastProvider } from "react-toast-notifications/dist/ToastProvider";
import { DefaultToast } from "react-toast-notifications";
import PrasnPatraPage from "./pages/PrasnPatraHome";
import TestResult from "./pages/PrasnPatraScoreCard";
import QuizEditPage from "./pages/PrasnPatraEdit";
import StatsPage from "./pages/StatsPage";
import QuizCreatePage from "./pages/PrasnPatraCreate";
import PrasnPatraTest from "./pages/PrasnPatraTest";
import ProfilePage from "./pages/ProfilePage";
import Login from "./pages/Login";
import ProfileWrap from "./components/ProfileWrap";
import axios from "axios";
import CONF from "./config.json";
import { useAuth } from "./authProvider.tsx";
import { Redirect } from "react-router-dom/cjs/react-router-dom.min";
import PrasnPatraDetail from "./pages/PrasnPatraDetail";
export const UserContext = React.createContext();

const userProfile = {
  userId: null,
  masterUserId: null,
  name: "animus",
  avatarUrl: null,
};

const reducer = (state, action) => {
  //console.log("user context dispatch:", action);
  let profile = { ...state };
  switch (action.type) {
    case "masterUser":
      profile.masterUserId = action.data;
      //console.log("profile", profile);
      return profile;
    case "profile":
      return { ...profile, ...action.data };
    default:
      break;
  }
  return state;
};
export const MyCustomToast = ({ children, ...props }) => (<DefaultToast {...props}>{children}</DefaultToast>
  // <div id="snackbar" className={props.appearance}>
  //   {children}
  //   <DefaultToast {...props}>{children}</DefaultToast>
  // </div>
);
function PrasnPatraRoutes() {
  // const [logged] = useAuth()
  const [user, dispatch] = useReducer(reducer, userProfile);
  // useEffect(() => {
  //   if(logged){
  //     const masterUserId = localStorage.getItem("masterUserId")
  //     dispatch({
  //       type: "masterUser",
  //       data: masterUserId,
  //     });
  //   }
  //   return () => {
  //     //console.log("router")
  //   }
  // }, [logged])

  return (
    <ToastProvider
      autoDismissTimeout={2000}
      components={{ Toast: MyCustomToast }}
      placement={"top-center"}
    >
      <UserContext.Provider value={{ ...user, dispatch: dispatch }}>
        <Router>
          <Switch>
            <Route path="/login">
              <Login redirectTo={"/?view=1"}/>
            </Route>
            <Route exact path="/">
              <ProfileWrap>
                <PrasnPatraPage />
              </ProfileWrap>
            </Route>
            <Route path="/detail/:ppId">
              <ProfileWrap>
                <PrasnPatraDetail />
              </ProfileWrap>
            </Route>
            <Route path="/test/:ppId">
              <ProfileWrap>
                <PrasnPatraTest />
              </ProfileWrap>
            </Route>
            <Route path="/result/:ppId">
              <ProfileWrap>
                <TestResult />
              </ProfileWrap>
            </Route>
            <Route path="/edit/:ppId">
              <ProfileWrap>
                <QuizEditPage />
              </ProfileWrap>
            </Route>
            <Route path="/stats/:ppId">
              <ProfileWrap>
                <StatsPage />
              </ProfileWrap>
            </Route>
            <Route path="/create">
              <ProfileWrap>
                <QuizCreatePage />
              </ProfileWrap>
            </Route>
            <Route path="/profile">
              <ProfileWrap>
                <ProfilePage />
              </ProfileWrap>
            </Route>
          </Switch>
        </Router>
      </UserContext.Provider>
    </ToastProvider>
  );
}

export default PrasnPatraRoutes;
