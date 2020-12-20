import React, { useState, useContext, useEffect } from "react";
import { useHistory } from "react-router";
import ProfilePage from "../pages/ProfilePage";
import { UserContext } from "../PrasnPatraRoutes";
import { useAuth, currentUser } from "../authProvider.tsx";
import Login from "../pages/Login";
export default function ProfileWrap({ children }) {
  const [logged] = useAuth();
  const userProfile = useContext(UserContext);
  const history = useHistory();
  useEffect(() => {
    if (!logged) return;
    if (!userProfile.masterUserId) {
      const masterUserId = localStorage.getItem("masterUserId");
      userProfile.dispatch({
        type: "masterUser",
        data: masterUserId,
      });
      //console.log("userProfile", userProfile)
    }
    return () => {
      //console.log("redirect to login page");
    };
  }, [logged]);

  function success() {
    //console.log("Profile is set in local session ..");
    // history.push("/");
    // sessionStorage.setItem(userProfile.profile.username, JSON.stringify(userProfile.profile.profile))
  }

  return (
    <div>
      {!logged && <Login/>}
      {logged && !userProfile.userId && <ProfilePage onSuccess={success} />}
      {logged && userProfile.userId && children}
    </div>
  );
}
