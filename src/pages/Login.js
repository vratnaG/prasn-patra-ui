import React, { useEffect } from "react";
import { GoogleLogin } from "react-google-login";
import axios from "axios";
import CONF from "../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../PrasnPatraRoutes";
import { useContext } from "react";
import setTheme from "../utilities/theme";
import { useAuth, login } from "../authProvider.tsx";
import { useTranslation } from "react-i18next";
import {
  FacebookShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import PpLogo from "../assets/PpLogo";

function Login(props) {
  const history = useHistory();
  const userProfile = useContext(UserContext);
  const [logged] = useAuth();
  const { t } = useTranslation();
  const title = "Prasn Patra";
  const shareUrl = "http://prasnpatra.in";
  useEffect(() => {
    if (logged) {
      props.redirectTo ? history.push(props.redirectTo) : null;
    }
    return () => {
      //console.log("login cleaned");
    };
  }, [logged]);
  function onSuccessGoogle(resp) {
    //console.log(resp);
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
        //console.log(res.data);
        props.redirectTo? history.push(props.redirectTo): null;
      })
      .catch((err) => alert(err));
  }

  function responseGoogle(err) {
    //console.log(err);
  }
  return (
    <div id="view">
      <div id="home_header">
        <div id="header_tabs">
          <h1 >
            {/* <i style={{ color: "#00CC80" }} className="fa fa-book" />  */}
            <label style={{color: "#1098f7"}}>Prasn</label><label style={{color: "grey"}}>Patra</label>
          </h1>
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
        <div id="start-cover">
          <div className="t4-3">Learn</div>
          <div className="vspace-0"/>
          <h1 className="rainbow-text">Practice</h1>
          <div className="vspace-0"/>
          <div className="t4-2">Make Impact</div>
          <div className="vspace-1"/>
          <div>
            <GoogleLogin
              clientId="573578405019-4h2buo8de5evcl5ucb5akjf8u752s00l.apps.googleusercontent.com"
              // buttonText="Login to Start Now"
              onSuccess={onSuccessGoogle}
              onFailure={responseGoogle}
              cookiePolicy={"single_host_origin"}
            ><label style={{color: "#1098F7"}}>Login to Start Now</label></GoogleLogin>
          </div>
        </div>
        <div id="cover-feature">
          <div id="feature-card">
            <div className="display-t4-1">
              <i style={{ color: "#00C2FF" }} className="fa fa-globe" />
            </div>
            <div className="display-t4-1">{t("Discover")}</div>
            <div>Discover over 10000 questions across 20+ examinations and launch your preparation into top gear</div>
          </div>
          <div id="feature-card">
            <div className="display-t4-1">
              <i style={{ color: "#1098f7" }} className="fa fa-book" />
            </div>
            <div className="display-t4-1">{t("PrasnPatra")}</div>
            <div>Find up-to-date, relevant and great quality questions and crack your exam</div>
          </div>
          <div id="feature-card">
            <div className="display-t4-1">
              <i style={{ color: "coral" }} className="fa fa-pie-chart" />
            </div>
            <div className="display-t4-1">{t("Track your Score")}</div>
            <div>Stay on top of your preparation by tracking your performance. Understand your areas of strength and weakness and prepare smarter and not just harder.</div>
          </div>
          <div id="feature-card">
            <div className="display-t4-1">
              <i style={{ color: "#F9C40A" }} className="fa fa-wrench" />
            </div>
            <div className="display-t4-1">{t("Create Your Own")}</div>
            <div>Create your own custom tests and help others prepare better. Coming Soon!</div>
          </div>
        </div>
        <div className="vspace-1"/>
        <div id="share-footer">
          <div>
            <WhatsappShareButton
              url={shareUrl}
              title={title}
              separator=" :: "
              className="share-button"
            >
              <i className="fa fa-whatsapp" />
              {/* <WhatsappIcon size={32} round /> */}
            </WhatsappShareButton>
            <FacebookShareButton
              url={shareUrl}
              quote={title}
              className="share-button"
            >
              <i className="fa fa-facebook" />
              {/* <FacebookIcon size={32} round /> */}
            </FacebookShareButton>
          </div>
        </div>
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
