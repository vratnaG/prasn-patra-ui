import React, { useState, useContext, useEffect } from "react";
import { useHistory } from "react-router";
import ProfilePage from "../pages/ProfilePage";
import { UserContext } from "../PrasnPatraRoutes";
import { useAuth, currentUser } from "../authProvider.tsx";
export default function ProfileWrap({ children }) {
  const [logged] = useAuth();
  const userProfile = useContext(UserContext);
  const history = useHistory();
  useEffect(() => {
    if (!logged) history.push("/login");
    if (!userProfile.masterUserId) {
      const masterUserId = localStorage.getItem("masterUserId");
      userProfile.dispatch({
        type: "masterUser",
        data: masterUserId,
      });
      console.log("userProfile", userProfile)
    }
    return () => {
      console.log("redirect to login page");
    };
  }, [logged]);

  function success() {
    console.log("Profile is set in local session ..");
    history.push("/");
    // sessionStorage.setItem(userProfile.profile.username, JSON.stringify(userProfile.profile.profile))
  }

  return (
    <div>
      {!userProfile.userId && <ProfilePage onSuccess={success} />}
      {userProfile.userId && children}
    </div>
  );
}
