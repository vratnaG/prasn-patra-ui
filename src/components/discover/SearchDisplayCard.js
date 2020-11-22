import React, { useState, useContext } from "react";
import axios from "axios";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import { UserContext } from '../../routes';
import Popup from "reactjs-popup";
import { useToasts } from "react-toast-notifications";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";
function SearchDisplayCard(props) {
  const userProfile = useContext(UserContext)
  var keyvalue = null;
  const { addToast } = useToasts();
  const {t} = useTranslation();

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

  function addProtectedQuiz(close) {
    console.log('value', keyvalue)
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/"
    const headers = {
      "quiz-key": keyvalue,
    };
    axios
      .post(shelfUrl, {
        ppId: props.data.id,
      }, {
        headers: headers
      })
      .then((res) => {
        res.status==200 && tost("success", "Added", props.data.title)
        res.status == 200 ? close() : null
        console.log('res:', res.status);
      })
      .catch((err) => {
        console.log('err:', err);
        err.response.status == 403 ? tost("error", "Invalid Key", "Please input correct key") : null
        //alert(JSON.stringify(err));
      });
  }

  function addToQuizshelf() {
    console.log('protected', props.data.published);
    const shelfUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/"
    axios
      .post(shelfUrl, {
        ppId: props.data.id,
      }, {
        headers: {}
      })
      .then((res) => {
        //console.log(res.status);
        res.status==200 && tost("success", "Added", props.data.title)
        res.status==208 && tost("warning", "Already exist", props.data.title)

      })
      .catch((err) => {
        //console.log(err);
        //alert(JSON.stringify(err));
        tost("error", err.message, props.data.title)
      });
  }

  return (
    <div>
      <div className="li-body-1 quiz-display-card" id={props.data.id}>
        <div className="center-v-1">
          <img className="square-round-1" src={imgUrlResolver(props.data.logo)} alt="" />
        </div>
        <div className="li-content-1">
          <div className="t4-2">{props.data.title}</div>
          <div className="t4-3">{props.data.subTitle}</div>
          <div className="quiz-lang">{props.data.language}</div>
          <div className="flex-space-around">
              {!props.data.protected ? <button className="btn-round-1" onClick={addToQuizshelf}>{t("add")} </button> : <Popup
                modal={true}
                trigger={<button className="btn-round-1" >{t("add")} <i className="fa fa-lock" /></button>}
                closeOnDocumentClick={true}
              >
                {close => <div className="flex-col-1">
                  <button className="btn-circle-1" onClick={close}>X</button>
                  <div className="vspace-1"/>
                  <input type="text" maxLength='6' placeholder="input quiz key"
                  onChange={(e) => keyvalue = e.target.value} /> 
                  <div className="vspace-1"/>
                  <button className="btn-round-1" onClick={() => addProtectedQuiz(close)}>Add</button></div>
                }
              </Popup>}
              <button className="btn-round-1" onClick={()=>props.showDetails(props.data.id)}>Info</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchDisplayCard;
