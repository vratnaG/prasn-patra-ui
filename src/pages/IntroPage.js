import React from "react";
import {Language} from "./LanguagePage";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { useTranslation } from "react-i18next";
import Heading from "../components/Heading";
import imgUrlResolver from "../utilities/api";
import PopupModal from "../components/PopupModal";

function IntroPage() {
  const history = useHistory();
  const { t } = useTranslation();
  return (
    <div>      
      <div className="nav">
        <button>
          <img width="30px" height="30px" src="/favicon.svg" />
        </button>
        <div className="t4-2">प्रश्न पत्र</div>
        <button className="btn-round-1" onClick={() => history.push("/")}>
          Start <i className="fa fa-sign-in" aria-hidden="true"></i>
        </button>
      </div>
      <div className="vspace-1"></div>
      <div>
        <video width="320" height="240" controls>
          {/* <source src={imgUrlResolver("5f4005746c934682e2f28b72")} type="video/mp4" /> */}
          <source src="/src/assets/prasn-patra.mov" type="video/mp4" />
          {/* <source src="movie.ogg" type="video/ogg" /> */}
          Your browser does not support the video tag.
        </video>
      </div>
      <div>
        <Heading>{t("quiz_shelf")}</Heading>

        <Heading>{t("quiz_bank")}</Heading>
      </div>
      <div className="footer-1 center-v-1">
        <Language />
      </div>
    </div>
  );
}

export default IntroPage;
