import React, { useState, useContext, useEffect } from "react";
import CONF from "../config.json";
import { UserContext } from "../routes";
import Loading from "./Loading";

function Profiles(props) {
  return (
    <div>
      <div className="display-t4-1">Profiles</div>
      <div className="flex-raster-1 ">
        {props.data.map((item) => (
          <div className="padding-1" onClick={()=>props.onClick(item)}>
            <div className="square-round-2">{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProfileWrap({ children }) {
  const profile = useContext(UserContext);

  const [loaded, setLoaded] = useState(0);
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
      console.log("user context", profile)
    if(profile.profile.profile){
        setLoaded(2)
        return
    }  
    loadProfiles()
    return () => {
      console.log("cleanup")

    };
  }, []);

  function loadProfiles(){
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log("profile: ", data);
        setProfiles(data);
        setLoaded(1);
      });
  }

  function addProfile(){
    const request = {
        name: profile.profile.username,
        gender: 'male'
    }  
    const url = CONF.baseUrl + "user/" + profile.profile.username + "/profile";
    fetch(url,
        {
            method:'POST',
            body: JSON.stringify(request)
        })
      .then((response) => response.json())
      .then((data) => {
        console.log("profile: ", data);
        setProfiles(data);
        setLoaded(1);
      });
  }

  function setProfile(value) {
    profile.profileDispatch({ type: "profile", data: value });
    setLoaded(2)
  }
  return (
    <div>
      {loaded == 0 && <Loading />}
      {loaded == 1 && <Profiles data={profiles} onClick={setProfile}/>}
      {loaded == 2 && children}
    </div>
  );
}
