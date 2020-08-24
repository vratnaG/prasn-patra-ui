import React from "react";
import TranslationService from "../services/TranslationService";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const langs = [
  {
    code: "en",
    name: "English",
    displayName: "English",
  },
  {
    code: "hi",
    name: "Hindi",
    displayName: "हिंदी",
  },
  {
    code: "te",
    name: "Telugu",
    displayName: "తెలుగు",
  },
];
function LanguagePage(props) {
  const history = useHistory();
  function setLang(val) {
    TranslationService.initLang(val);
    props.loc? history.push(props.loc): history.push("/");
  }
  return (
    <div>
      <div className="display-t4-1">Language</div>
      <div className="flex-raster-1">
        {langs.map((item) => (
          <div className="padding-1" >
            <div className="square-round-2" onClick={() => setLang(item.code)}>
              <span >
                {item.displayName}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LanguagePage;
