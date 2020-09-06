import React, { useState, useContext, useEffect } from "react";
import ProfilePage from "../pages/ProfilePage";
import { UserContext } from "../routes";
export default function ProfileWrap({ children }) {
  const userProfile = useContext(UserContext);

  function success(){
    console.log("Profile is set in local session ..")
    // sessionStorage.setItem(userProfile.profile.username, JSON.stringify(userProfile.profile.profile))
  }

  return (
    <div>
      {userProfile.profile.profile && children}
      {!userProfile.profile.profile && <ProfilePage onSuccess={success}/>}
    </div>
  );
}
