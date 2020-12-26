import React, { useState, useContext, useEffect } from "react";
import CONF from "../config.json";
import { UserContext } from "../PrasnPatraRoutes";
import Loading from "../components/Loading";
import AddProfile from "../components/AddProfile";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { useToasts } from "react-toast-notifications";
import imgUrlResolver from "../utilities/api";
import {logout, authFetch} from "../authProvider.tsx";
import axios from "axios";
import theme from "../utilities/theme";
function Profiles(props) {
  const edit = true;
  const view = false;
  return (
    <div>
      <div className="center-h-1 category">{props.data.length? "Choose Profile to continue" : "Create a profile to continue"}</div>
      <div className="vspace-0" />

      <div className="flex-raster-1 ">
        {props.data.map((item) => (
          <div>
            {props.mode == edit && (
              <div className="padding-1">
                <div className="container">
                  <img
                    className="avatar-1"
                    src={imgUrlResolver(item.avatarUrl)}
                    alt="Snow"
                  />
                  <div id="profile-edit-panel" className="holder">
                    <div
                      id="pp-btn-icon-secondary"
                      onClick={() => props.deleteProfile(item.userId)}
                    >
                      <i className="fa fa-trash" />
                    </div>
                    <div
                      id="pp-btn-icon-secondary"
                      onClick={() => props.editProfile(item)}
                    >
                      <i className="fa fa-pencil" />
                    </div>
                  </div>
                  <div id="pp-profile-name" className="center-h-1">{item.name}</div>
                </div>
              </div>
            )}
            {props.mode == view && (
              <div className="padding-1" onClick={() => props.onClick(item)}>
                <img
                  className="avatar-1"
                  src={imgUrlResolver(item.avatarUrl)}
                />
                <div id="pp-profile-name" className="center-h-1">{item.name}</div>
              </div>
            )}
          </div>
        ))}
        <div className="padding-1" onClick={props.onCreate}>
          <div className="avatar-1 center-v-1 fa-5x">
            <i className="fa fa-plus" />
          </div>
          <div id="pp-profile-name" className="center-h-1">{"Add New"}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage(props) {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   masterUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const history = useHistory();
  const [view, setView] = useState(0);
  const [manageProfile, setManageProfile] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const [currProfile, setCurrProfile] = useState(null);
  const { addToast } = useToasts();
  const _loader = 0;
  const _chooseProfile = 1;
  const _addProfile = 2;
  const _editProfile = 3;

  function tost(appearance, title, message) {
    // setProtected(true);
    addToast(
      <div>
        {title}
        <div className="t4-4">{message}</div>
      </div>,
      {
        appearance: appearance,
        autoDismiss: true,
      }
    );
  }
  useEffect(() => {
    //console.log("user context", userProfile);
    if(!userProfile.masterUserId) return;

    const url = CONF.baseUrl + "user/" + userProfile.masterUserId + "/profile/";
    if (userProfile.masterUserId && userProfile.masterUserId != "unknown")
      authFetch(url)
      .then((response)=>response.json())
        .then((data) => {
          //console.log("profile: ", data);
          if (data.length == 0) {
            setView(2);
            addToast(
              <div>
                <div className="t4-3">No Profile Exist</div> Please create a
                profile
              </div>,
              {
                appearance: "warning",
                autoDismiss: true,
              }
            );
            return;
          }
          setProfiles(data);
          setView(1);
        })
        .catch((err) => {
          tost("error", "profile page", err.message);
        });
    return () => {
      //console.log("cleanup");
    };
  }, [userProfile]);

  function loadProfiles() {
    const url = CONF.baseUrl + "user/" + userProfile.masterUserId + "/profile/";
    authFetch(url)
    .then((response)=> response.json())
      .then((data) => {
        //console.log("profile: ", data);
        if (data.length == 0) {
          setView(2);
          addToast(
            <div>
              <div className="t4-3">No Profile Exist</div> Please create a
              profile
            </div>,
            {
              appearance: "warning",
              autoDismiss: true,
            }
          );
          return;
        }
        setProfiles(data);
        setView(1);
      })
      .catch((err) => {
        tost("error", "profile pagec", err.message);
      });
  }

  function createNewProfile(data) {
    const url = CONF.baseUrl + "user/" + userProfile.masterUserId + "/profile";
    authFetch(url, {method: "POST", body: JSON.stringify(data)})
    .then((response) => response.json())
      .then((data) => {
        console.log("Created: ", data);
        userProfile.dispatch({ type: "profile", data });
        // loadProfiles();
        props.onSuccess ? props.onSuccess(data) : history.push("/");
      })
      .catch((err) => {
        tost("error", "profile create", err.message);
      });
  }

  function setProfile(value) {
    //console.log("setting session storage ");
    //console.log(userProfile.masterUserId, JSON.stringify(value));
    const masterUserId = userProfile.masterUserId;
    localStorage.setItem(masterUserId, JSON.stringify(value));
    userProfile.dispatch({ type: "profile", data: value });
    addToast(
      <div>
        <div className="t4-3">{value.name}</div> profile is set
      </div>,
      {
        appearance: "success",
        autoDismiss: true,
      }
    );
    props.onSuccess ? props.onSuccess(value) : history.push("/");
  }

  function logOut() {
    const username = userProfile.masterUserId;
    //console.log("clearing local storage", username);
    localStorage.removeItem("userProfile");
    localStorage.removeItem("token")
    history.push("/log-out");
  }

  function editProfile(value) {
    setCurrProfile(value);
    setView(_editProfile);
  }

  function deleteProfile(id) {
    if(id == userProfile.userId) {
      addToast(
        <div>
          <div className="t4-3">Profile Can't delete</div>
          profile is in use
        </div>,
        {
          appearance: "warning",
          autoDismiss: true,
        }
      );
      return
    }
    const confirmed = confirm("are you sure want to delete");
    if (!confirmed) return;
    //console.log("deleting...", id, userProfile);
    const url =
      CONF.baseUrl + "user/" + userProfile.masterUserId + "/profile/" + id + "/";

    authFetch(url,  {method: "DELETE"})
    .then(response=>response.json())
      .then((data) => {
        if (userProfile.userId == id) profile.dispatch({ type: "profile", data: {userId: null} });
        loadProfiles();
        addToast(
          <div>
            <div className="t4-3">Profile Disabled</div>
            {data.data.message}
          </div>,
          {
            appearance: "success",
            autoDismiss: true,
          }
        );
      })
      .catch((err) => {
        tost("error", "profile disable", err.message);
      });
  }

  function updateProfile(data) {
    //console.log("updating", data);
    const url =
      CONF.baseUrl +
      "user/" +
      userProfile.masterUserId +
      "/profile/" +
      data.userId;
    const headers = { "access-token": sessionStorage.getItem("token") };
    authFetch(url, {method: "PUT", body: JSON.stringify(data), headers})
      .then((data) => {
        //console.log("Updated: ", data.data);
        loadProfiles();
        tost("success", "profile updated", "Success");
      })
      .catch((err) => {
        tost("error", "profile updated", err.message);
      });
  }
  function close() {
    if (!userProfile.userId) {
      addToast(
        <div>
          <div className="t4-3">Profile Not Selected</div> please select a
          profile to proceed
        </div>,
        {
          appearance: "warning",
          autoDismiss: true,
        }
      );
      return;
    }

    history.push("/");
  }

  return (
    <div id="view">
      {view == _loader && <Loading />}
      {view == _chooseProfile && (
        <div>
          <div id="home_header">

            <div id="header_tabs">
            <div className="header_tab" onClick={close}>
            <i style={{color:"#1098f7"}} className="fa fa-home"/> 
            <label > Home</label>
          </div>
              <div
                className={manageProfile ? "header_tab" : "header_tab active"}
              >
                <label onClick={() => setManageProfile(false)}>
                  <i style={{color:"#00C2FF"}} className="fa fa-user"/> Profile</label>
              </div>
              <div>
                <label
                  className={manageProfile ? "header_tab active" : "header_tab"}
                  onClick={() => setManageProfile(true)}
                >
                 <i style={{color:"#F9C40A"}} className="fa fa-pencil-square"/> ManageProfile
                </label>
              </div>
              
            </div>
            <div id="header_profile">
            <div ><i className="fa fa-paint-brush" onClick={theme}/></div>
              <div id="pp-btn-test" onClick={()=>{logout(); history.push("/login")}}>
                <i className="fa fa-sign-out"/>
              </div>
            </div>
          </div>
          <div id="home_tab_panel" className="center-v-1">
            <Profiles
              data={profiles}
              onClick={setProfile}
              onCreate={() => setView(2)}
              mode={manageProfile}
              deleteProfile={deleteProfile}
              editProfile={editProfile}
            />
          </div>
        </div>
      )}

      {view == _addProfile && (
        <AddProfile
          onCreate={createNewProfile}
          close={() => setView(_chooseProfile)}
        />
      )}
      {view == _editProfile && (
        <AddProfile
          onCreate={updateProfile}
          data={currProfile}
          close={() => setView(_chooseProfile)}
        />
      )}
    </div>
  );
}
