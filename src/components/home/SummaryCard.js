import React, { useState, useEffect, useContext } from "react";
import { UserContext } from "../../routes";
import CONF from "../../config.json";

function SummaryCard(props) {
  const [data, setData] = useState();
  const userProfile = useContext(UserContext);

  useEffect(() => {
    const url = CONF.baseUrl+"user/"+userProfile.profile.profile.userId +
    "/summary/" + props.for;
    console.log("user context", userProfile);

    // if(profile.profile.username && profile.profile.username!='unknown')
    fetch(url)
      .then((response) => response.json())
      .then((response) =>{
        const items = Object.keys(response).map((key) =>
          
          <div className="nav" >
            <div className="t4-3">{key}</div>
            <div>{response[key]}</div>
          </div>
        
      ); console.log("Items", items); setData(items)}
      );
    return () => {
      console.log("cleanup");
    };
  }, []);

  return (
    <div className="center-v-1">
      <div className="summary-card">
      {/* <div className="t4-2">Summary</div> */}
      {/* <div className="vspace-0" /> */}
      {data}
    </div>
    </div>
    
  );
}

export default SummaryCard;
