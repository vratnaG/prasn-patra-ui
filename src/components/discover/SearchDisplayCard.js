import React, { useState, useContext } from "react";
import axios from "axios";
import CONF from "../../config.json";
import { useHistory } from "react-router";
import { UserContext } from "../../PrasnPatraRoutes";
import Popup from "reactjs-popup";
import { useToasts } from "react-toast-notifications";
import { useTranslation } from "react-i18next";
import imgUrlResolver from "../../utilities/api";
import truncate from "../../utilities/queryString";
import Share from "../Share";
import{authFetch} from '../../authProvider.tsx';

function SearchDisplayCard(props) {
  const userProfile = useContext(UserContext);
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  var keyvalue = null;
  const { addToast } = useToasts();
  const { t } = useTranslation();
  const shareUrl = `${CONF.uiBaseUrl}detail/${props.data.id}`;

  const history = useHistory();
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
    //console.log("value", keyvalue);
    const shelfUrl =
      CONF.baseUrl + "user/" + userProfile.userId + "/prasn-patra-shelf/";
    const headers = {
      "quiz-key": keyvalue,
    };
    const payload = {
      ppId: props.data.id,
    }
    authFetch(
        shelfUrl,
        {
          method: "POST",
          body: JSON.stringify(payload),
          headers: headers,
        }
      )
      .then((res) => {
        res.status == 200 && tost("success", "Added", props.data.title);
        res.status == 200 ? close() : null;
        //console.log("res:", res.status);
      })
      .catch((err) => {
        //console.log("err:", err);
        err.response.status == 403
          ? tost("error", "Invalid Key", "Please input correct key")
          : null;
        //alert(JSON.stringify(err));
      });
  }

  function addToQuizshelf() {
    //console.log("protected", props.data.published);
    const shelfUrl =
      CONF.baseUrl + "user/" + userProfile.userId + "/prasn-patra-shelf/";
      const payload = {
        ppId: props.data.id,
      }
      authFetch(
        shelfUrl,
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      )
      .then((res) => {
        ////console.log(res.status);
        res.status == 200 && tost("success", "Added", props.data.title);
        res.status == 208 && tost("warning", "Already exist", props.data.title);
      })
      .catch((err) => {
        ////console.log(err);
        //alert(JSON.stringify(err));
        tost("error", err.message, props.data.title);
      });
  }

  return (
    <div id="pp-display-card">
      <div id="pp-overall">
        <div id="pp-title-logo">
          <img className="pp-card-logo" src={imgUrlResolver(props.data.logo)} />
          <div id="pp-title-category">
            <div id="pp-title">
              <label>{truncate(props.data.title, 60)}</label>
            </div>
            <div id="pp-category-rating">
              <div>
                <i className="fa fa-lock" style={{ paddingRight: "15px" }} />
                <label>{props.data.category}</label>
              </div>
              <div>
                <i className="fa fa-star" style={{ color: "#F9C40A" }} />
                <label>{props.data.rating}</label>
              </div>
            </div>
          </div>
        </div>
        <div id="pp-info">
          <div id="pp-info-label">
            <i className="fa fa-clock-o" /> Time {props.data.maxTimeSec / 60}{" "}
            min
          </div>
          <div id="pp-info-label">
            <i className="fa fa-file-text" />{" "}
            <label>Questions {props.data.quesCount}</label>
          </div>
          <div id="pp-info-label">
            <i className="fa fa-file" />{" "}
            <label>Marks {props.data.maxScore}</label>
          </div>
        </div>
        <div id="pp-tag-n-action">
          <div className="flex-raster-1">
            <label id="pp-tag-2">{props.data.language}</label>
            {props.data.tags.map((item, i) => (
              <label id={"pp-tag-" + (i % 3)}>{item}</label>
            ))}
          </div>
          <div>
            <Popup
              trigger={
                <i
                  id="share"
                  className="fa fa-share-alt-square"
                />
              }
            >
              <Share title={props.data.title} link={shareUrl} />
            </Popup>
            <i
              id="share"
              className="fa fa-share"
              style={{ paddingLeft: "15px", cursor: "pointer" }}
            />
          </div>
        </div>
      </div>
      <div id="pp-action">
        <div
          id="pp-btn-secondary"
          onClick={() => {
            const conf = confirm(" Ready to take test!");
            if (!conf) return;
            history.push("/test/" + props.data.id);
          }}
        >
          Start
        </div>
        <div
          id="pp-btn-secondary"
          onClick={() => props.showDetails(props.data.id)}
        >
          Info
        </div>

        {!props.data.protected ? (
          <div id="pp-btn-primary" onClick={addToQuizshelf}>
            ADD
          </div>
        ) : (
          <Popup
            modal={true}
            trigger={
              <div id="pp-btn-primary">
                <i className="fa fa-lock" /> ADD
              </div>
            }
            closeOnDocumentClick={true}
          >
            {(close) => (
              <div className="flex-col-1">
                <button className="btn-circle-1" onClick={close}>
                  X
                </button>
                <div className="vspace-1" />
                <input
                  type="text"
                  maxLength="6"
                  placeholder="input quiz key"
                  onChange={(e) => (keyvalue = e.target.value)}
                />
                <div className="vspace-1" />
                <div
                  id="pp-btn-primary"
                  onClick={() => addProtectedQuiz(close)}
                >
                  ADD
                </div>
              </div>
            )}
          </Popup>
        )}
      </div>
    </div>
  );
}

export default SearchDisplayCard;
