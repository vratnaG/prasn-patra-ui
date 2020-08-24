import React, { useState, useContext, useEffect } from "react";
import CONF from "../config.json";
import { UserContext } from "../routes";
import Loading from "../components/Loading";
import AddProfile from "../components/AddProfile";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

function Profiles(props) {
  return (
    <div>
      <div className="display-t4-1">Profiles</div>
      <div className="flex-raster-1 ">
        {props.data.map((item) => (
          <div className="padding-1" onClick={() => props.onClick(item)}>
            <div className="square-round-2">{item.name}</div>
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

  useEffect(() => {
    console.log("user context", profile);
    // if (profile.profile.profile) {
    //   setLoaded(1);
    //   return;
    // }
    loadProfiles();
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
    profile.profileDispatch({ type: "profile", data: value });
    // props.onSuccess ? props.onSuccess(value) : console.log("profile activated");
    history.push("/")
  }

  return (
    <div>
      {loaded == 0 && <Loading />}
      {loaded == 1 && (
        <div>
          <div className="nav">
            <button className="btn-round-1" onClick={()=>history.push('/log-out')}>Logout</button>
            <button className="btn-circle-1" onClick={()=>history.push('/')}>X</button>
          </div>
          <Profiles data={profiles} onClick={setProfile} />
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
