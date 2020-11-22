import React, { useState, useContext, useEffect } from "react";
import CONF from "../config.json";
import { UserContext } from "../routes";
import Loading from "../components/Loading";
import AddProfile from "../components/AddProfile";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { useToasts } from "react-toast-notifications";
import imgUrlResolver from "../utilities/api";
import axios from 'axios';
function Profiles(props) {
  const edit = true;
  const view = false;

  return (
    <div>
      <div className="vspace-1" />
      <div className="display-label">
        <div className="display-t4-1">Profiles</div>
        <div className="line"></div>{" "}
      </div>
      <div className="vspace-0" />
      <div className="flex-raster-1 ">
        {props.data.map((item) => (
          <div>
            {props.mode == edit && (
              <div className="padding-1">
                <div className="container">
                  <img className="avatar-1" src={imgUrlResolver(item.avatarUrl)} alt="Snow" />
                  <div className="holder nav">
                  <button
                      className="btn-circle-1 "
                      onClick={() => props.deleteProfile(item.userId)}
                    >
                      <i className="fa fa-trash" />
                    </button>
                    <button
                      className="btn-circle-1 "
                      onClick={() => props.editProfile(item)}
                    >
                      <i className="fa fa-pencil" />
                    </button>
                    
                  </div>
                </div>
                <div className="center-h-1">{item.name}</div>
              </div>
            )}
            {props.mode == view && (
              <div className="padding-1" onClick={() => props.onClick(item)}>
                <img
                  className="avatar-1"
                  src={imgUrlResolver(item.avatarUrl)}
                />
                <div className="center-h-1">{item.name}</div>
              </div>
            )}
          </div>
        ))}
        <div className="padding-1" onClick={props.onCreate}>
          <div className="avatar-1 center-v-1 fa-5x">
            <i className="fa fa-plus" />
          </div>
          <div className="center-h-1">{"Add New"}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage(props) {
  const profile = useContext(UserContext);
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
    console.log("user context", profile);

    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    if (profile.profile.username && profile.profile.username != "unknown")
      axios.get(url)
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
          tost('error', 'profile page', err.message)
        })
    return () => {
      console.log("cleanup");
    };
  }, []);

  function loadProfiles() {
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    axios.get(url)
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
        tost('error', 'profile pagec', err.message)
      })
  }

  function createNewProfile(data) {
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    axios.post(url, data)
      .then((data) => {
        console.log("Created: ", data.data);
        loadProfiles();
      })
      .catch((err) => {
        tost('error', 'profile create', err.message)
      })
  }

  function setProfile(value) {
    console.log("setting session storage ");
    console.log(profile.profile.username, JSON.stringify(value));
    const username = profile.profile.username;
    localStorage.setItem(username, JSON.stringify(value));
    profile.profileDispatch({ type: "profile", data: value });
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
    const username = profile.profile.username;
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
    console.log("deleting...", id, profile.profile);
    const url =
      CONF.baseUrl + "user/" + profile.profile.username + "/profile/" + id;

    axios.delete(url)
      .then((data) => {
        if (profile.profile.profile.userId == id) profile.profileDispatch({ type: "profile", data: undefined });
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
        tost('error', 'profile disable', err.message)
      })
  }

  function updateProfile(data) {
    console.log("updating", data);
    const url =
      CONF.baseUrl +
      "user/" +
      profile.profile.username +
      "/profile/" +
      data.userId;
    const headers = { "access-token": sessionStorage.getItem("token") };
    axios.put(url, data, headers)
      .then((data) => {
        console.log("Updated: ", data.data);
        loadProfiles();
        tost('success', 'profile updated', "Success")
      })
      .catch((err) => {
        tost('error', 'profile updated', err.message)
      })
  }
  function close() {
    if (!profile.profile.profile) {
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
    <div>
      {view == _loader && <Loading />}
      {view == _chooseProfile && (
        <div>
          <div className="nav">
            <button className="btn-round-1" onClick={logOut}>
              Logout
            </button>
            <button className="btn-circle-1" onClick={close}>
              X
            </button>
          </div>
          <Profiles
            data={profiles}
            onClick={setProfile}
            onCreate={() => setView(2)}
            mode={manageProfile}
            deleteProfile={deleteProfile}
            editProfile={editProfile}
          />
          <div className="vspace-1" />
          <div className="vspace-1" />
          <div className="center-h-w100">
            <button
              className="btn-square-1"
              onClick={() => setManageProfile(!manageProfile)}
            >
              {manageProfile ? "Exit" : "Manage Profile"}
            </button>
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
