import React, { useEffect } from "react";
import { GoogleLogin } from "react-google-login";
import axios from "axios";
import CONF from "../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../PrasnPatraRoutes";
import { useContext } from "react";
import setTheme from "../utilities/theme";
import { useAuth, login } from "../authProvider.tsx";

function Login(props) {
  const history = useHistory();
  const userProfile = useContext(UserContext);
  const [logged] = useAuth();
  useEffect(() => {
    if (logged) {
      props.redirect ? history.push(props.redirect) : history.push("/");
    }
    return () => {
      console.log("login cleaned");
    };
  }, [logged]);
  function onSuccessGoogle(resp) {
    console.log(resp);
    const url = `${CONF.baseUrl}token-exchange/google/`;
    axios
      .post(url, { token: resp.tokenId })
      .then((res) => {
        const data = JSON.parse(atob(res.data.accessToken.split(".")[1]));
        const masterUserId = data.sub;
        localStorage.setItem("masterUserId", masterUserId);
        userProfile.dispatch({
          type: "masterUser",
          data: masterUserId,
        });
        login(res.data);
        console.log(res.data);
        history.push("/");
      })
      .catch((err) => alert(err));
  }

  function responseGoogle(err) {
    console.log(err);
  }
  return (
    <div id="view">
      <div id="home_header">
        <div id="header_tabs">
          <div>
              <i style={{ color: "#00CC80" }} className="fa fa-book" />{" "}
              Prasn Patra
            </div>
        </div>
        {/* <div id="header_profile" onClick={() => history.push("/profile")}>
          <div>
            <img
              id="header_profile_logo"
              src={imgUrlResolver(userProfile.avatarUrl)}
            />
          </div>
          <label id="header_profile_text">{userProfile.name}</label>
        </div> */}
      </div>

      <div id="home_tab_panel">
          <div className="title">Welcome to Prasn Patra</div>
          <div className="vspace-1"/>
          <div><GoogleLogin
            clientId="573578405019-4h2buo8de5evcl5ucb5akjf8u752s00l.apps.googleusercontent.com"
            buttonText="Start"
            onSuccess={onSuccessGoogle}
            onFailure={responseGoogle}
            cookiePolicy={"single_host_origin"}
          /></div>
      </div>
      <div className="section-body">
        <div id="header">
          <button onClick={() => setTheme("dark")}>Theme</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
