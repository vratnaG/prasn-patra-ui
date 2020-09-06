import React, { useState, useContext, useEffect } from "react";
import CONF from "../config.json";
import { UserContext } from "../routes";
import Loading from "../components/Loading";
import AddProfile from "../components/AddProfile";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { useToasts } from 'react-toast-notifications'

function Profiles(props) {
  return (
    <div>
      <div className="display-t4-1">Profiles</div>
      <div className="flex-raster-1 ">
        {props.data.map((item) => (
          <div className="padding-1" >
            <div className="square-round-2" onClick={() => props.onClick(item)}>{item.name}</div>
            <button onClick={()=>props.onDelete(item.userId)}><i className="fa fa-trash"/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProfilePage(props) {
  const profile = useContext(UserContext);
  const history = useHistory();
  const [loaded, setLoaded] = useState(0);
  const [profiles, setProfiles] = useState([]);
  const {addToast} = useToasts()
  useEffect(() => {
    console.log("user context", profile);
    // if (profile.profile.profile) {
    //   setLoaded(1);
    //   return;
    // }
    // if(profile.profile.userId && profile.profile.userId != 'unknown') 
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    if(profile.profile.username && profile.profile.username!='unknown')
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log("profile: ", data);
        if(data.length == 0){
          setLoaded(2);
          addToast(<div><div className="t4-3">No Profile Exist</div> Please create a profile</div>, {
            appearance: 'warning',
            autoDismiss: true,
          })
          return
        }
        setProfiles(data);
        setLoaded(1);
      });
    return () => {
      console.log("cleanup");
    };
  }, []);

  function loadProfiles() {
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log("profile: ", data);
        if(data.length == 0){
          setLoaded(2);
          addToast(<div><div className="t4-3">No Profile Exist</div> Please create a profile</div>, {
            appearance: 'warning',
            autoDismiss: true,
          })
          return
        }
        setProfiles(data);
        setLoaded(1);
      });
  }

  function createNewProfile(data) {
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    fetch(url, {
      method: "POST",
      body: JSON.stringify(data),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Created: ", data);
        loadProfiles();
      });
  }

  function setProfile(value) {
    console.log("setting session storage ")
    console.log(profile.profile.username, JSON.stringify(value))
    const username = profile.profile.username
    localStorage.setItem(username, JSON.stringify(value))
    profile.profileDispatch({ type: "profile", data: value });

    props.onSuccess ? props.onSuccess(value) : history.push("/");
    addToast(<div><div className="t4-3">{value.name}</div> profile is set</div>, {
      appearance: 'success',
      autoDismiss: true,
    })
    
  }

  function logOut(){
    const username = profile.profile.username
    console.log("clearing local storage", username);
    localStorage.removeItem(username)
    history.push('/log-out')
  }

  function deleteProfile(id){
    console.log("deleting...")
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile/"+id;

    fetch(url, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((data) => {
        loadProfiles()
      addToast(<div><div className="t4-3">Profile Disabled</div>{data.message}</div>, {
          appearance: 'success',
          autoDismiss: true,
        })
      });
  }
  function close(){
    if(!profile.profile.profile){
      addToast(<div><div className="t4-3">Profile Not Selected</div> please select a profile to proceed</div>, {
        appearance: 'warning',
        autoDismiss: true,
      })
      return
    }
    
    history.push('/')
  }

  return (
    <div>
      {loaded == 0 && <Loading />}
      {loaded == 1 && (
        <div>
          <div className="nav">
            <button className="btn-round-1" onClick={logOut}>Logout</button>
            <button className="btn-circle-1" onClick={close}>X</button>
          </div>
          <Profiles data={profiles} onClick={setProfile} onDelete={deleteProfile}/>
          <div className="vspace-0"/>
          <button className="btn-circle-1" onClick={()=>setLoaded(2)}>
            +
          </button>
        </div>
      )}
      {loaded == 2 && <AddProfile onCreate={createNewProfile} close={()=>setLoaded(1)}/>}
    </div>
  );
}
