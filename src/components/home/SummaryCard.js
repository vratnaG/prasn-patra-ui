import React, { useState, useEffect, useContext } from "react";
import { UserContext } from "../../routes";
import CONF from "../../config.json";
import axios from "axios";
import { useToasts } from "react-toast-notifications";

function SummaryCard(props) {
  const [data, setData] = useState();
  const userProfile = useContext(UserContext);
  const { addToast } = useToasts();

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
    const url = CONF.baseUrl + "user/" + userProfile.profile.profile.userId +
      "/summary/" + props.for;
    //console.log("user context", userProfile);

    // if(profile.profile.username && profile.profile.username!='unknown')
    axios
      .get(url)
      .then((response) => {
        const items = Object.keys(response.data).map((key) =>

          <div className="nav" >
            <div className="t4-3">{key}</div>
            <div>{response.data[key]}</div>
          </div>

        ); //console.log("Items", items); setData(items)
      }
      )
      .catch((err) => {
        tost('error', 'Data not found', err.message)
      })
    return () => {
      //console.log("cleanup");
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
