import React from "react";
import TranslationService from "../services/TranslationService";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import Heading from "../components/Heading";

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
export function Language(props) {
  function setLang(val) {
    TranslationService.initLang(val);
    localStorage.setItem("lang", val);
    props.onSuccess?props.onSuccess():null
  }
  return (
    <div>
      <div className="flex-raster-1">
        {langs.map((item) => (
          <div className="padding-1" >
            <div onClick={() => setLang(item.code)}>
              <button className={props.box?"square-round-2":"lang"} >
                {item.displayName}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LanguagePage(props) {
  const history = useHistory();
  function onSuccess(){
    props.loc? history.push(props.loc): history.push("/");
  }
  return (
    <div>
      <Heading>Language</Heading>
      <Language onSuccess={onSuccess} box={true}/>
    </div>
  )
}
