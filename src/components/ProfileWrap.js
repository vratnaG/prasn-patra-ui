import React, { useState, useContext, useEffect } from "react";
import ProfilePage from "../pages/ProfilePage";
import { UserContext } from "../routes";
export default function ProfileWrap({ children }) {
  const userProfile = useContext(UserContext);
  return (
    <div>
      {userProfile.profile.profile && children}
      {!userProfile.profile.profile && <ProfilePage />}
    </div>
  );
}
