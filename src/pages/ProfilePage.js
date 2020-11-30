import React, { useState, useContext, useEffect } from "react";
import CONF from "../config.json";
import { UserContext } from "../routes";
import Loading from "../components/Loading";
import AddProfile from "../components/AddProfile";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { useToasts } from "react-toast-notifications";
import imgUrlResolver from "../utilities/api";
import axios from "axios";
function Profiles(props) {
  const edit = true;
  const view = false;
  const userProfile = {
    userId: "5f4f81e2f7bb967caa4c6a46",
    sourceUserId: "guest",
    name: "Anand",
    avatarUrl: "5f831e91ffdbacb6d859cd6c",
  };
  return (
    <div>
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
  // const profile = useContext(UserContext);
  const userProfile = {
    userId: "5f4f81e2f7bb967caa4c6a46",
    sourceUserId: "guest",
    name: "Anand",
    avatarUrl: "5f831e91ffdbacb6d859cd6c",
  };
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
        <div className="t4-3">{title}</div>
        {message}
      </div>,
      {
        appearance: appearance,
        autoDismiss: true,
      }
    );
  }
  useEffect(() => {
    console.log("user context", userProfile);

    const url = CONF.baseUrl + "user/" + userProfile.sourceUserId + "/profile";
    if (userProfile.sourceUserId && userProfile.sourceUserId != "unknown")
      axios
        .get(url)
        .then((data) => {
          console.log("profile: ", data.data);
          if (data.data.length == 0) {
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
          setProfiles(data.data);
          setView(1);
        })
        .catch((err) => {
          tost("error", "profile page", err.message);
        });
    return () => {
      console.log("cleanup");
    };
  }, []);

  function loadProfiles() {
    const url = CONF.baseUrl + "user/" + userProfile.sourceUserId + "/profile";
    axios
      .get(url)
      .then((data) => {
        console.log("profile: ", data.data);
        if (data.data.length == 0) {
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
        setProfiles(data.data);
        setView(1);
      })
      .catch((err) => {
        tost("error", "profile pagec", err.message);
      });
  }

  function createNewProfile(data) {
    const url = CONF.baseUrl + "user/" + userProfile.sourceUserId + "/profile";
    axios
      .post(url, data)
      .then((data) => {
        console.log("Created: ", data.data);
        loadProfiles();
      })
      .catch((err) => {
        tost("error", "profile create", err.message);
      });
  }

  function setProfile(value) {
    console.log("setting session storage ");
    console.log(userProfile.sourceUserId, JSON.stringify(value));
    const username = userProfile.sourceUserId;
    localStorage.setItem(username, JSON.stringify(value));
    // profile.profileDispatch({ type: "profile", data: value });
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
    const username = userProfile.sourceUserId;
    console.log("clearing local storage", username);
    localStorage.removeItem(username);
    history.push("/log-out");
  }

  function editProfile(value) {
    setCurrProfile(value);
    setView(_editProfile);
  }

  function deleteProfile(id) {
    const confirmed = confirm("are you sure want to delete");
    if (!confirmed) return;
    console.log("deleting...", id, userProfile);
    const url =
      CONF.baseUrl + "user/" + userProfile.sourceUserId + "/profile/" + id;

    axios
      .delete(url)
      .then((data) => {
        // if (userProfile.userId == id) profile.profileDispatch({ type: "profile", data: undefined });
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
    console.log("updating", data);
    const url =
      CONF.baseUrl +
      "user/" +
      userProfile.sourceUserId +
      "/profile/" +
      data.userId;
    const headers = { "access-token": sessionStorage.getItem("token") };
    axios
      .put(url, data, headers)
      .then((data) => {
        console.log("Updated: ", data.data);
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
                <i className="fa fa-home"/> PrasnPatra
          </div>
              <div
                className={manageProfile ? "header_tab" : "header_tab active"}
              >
                <label onClick={() => setManageProfile(false)}>
                  <i className="fa fa-user"/> Profile</label>
              </div>
              <div>
                <label
                  className={manageProfile ? "header_tab active" : "header_tab"}
                  onClick={() => setManageProfile(true)}
                >
                 <i className="fa fa-pencil-square"/> ManageProfile
                </label>
              </div>
              
            </div>
            <div id="header_profile">
              
              <div id="pp-btn-test" onClick={logOut}>
                Logout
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
