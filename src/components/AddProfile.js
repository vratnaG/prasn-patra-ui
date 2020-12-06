import React, { useState, useContext } from "react";
import { UserContext } from "../routes";
import Upload from "./Upload";
import imgUrlResolver from "../utilities/api";
import { Language } from "../pages/LanguagePage";
import Heading from "./Heading";
const initialProfile = {
  name: "",
  gender: null,
  avatarUrl: "http://picsum.photos/100",
  relation: "self",
};

const profileSampleImages = [
  "http://picsum.photos/id/3/100/100",
  "http://picsum.photos/id/13/100/100",
  "http://picsum.photos/id/127/100/100",
  "http://picsum.photos/id/143/100/100",
  "http://picsum.photos/id/1023/100/100",
  "http://picsum.photos/id/1070/100/100",
];

export default function AddProfile(props) {
  const [view, setView] = useState(0);
  const [profDetail, setProfDetail] = useState(
    props.data ? props.data : initialProfile
  );
  const _basic = 0;
  const _avatarSelect = 1;

  function setProfileAttr(attr, value) {
    let profile = { ...profDetail };
    profile[attr] = value;
    setProfDetail(profile);
  }

  function onCreate() {
    props.onCreate(profDetail);
  }
  return (
    <div id="view">
      <div id="home_header">
          <div id="h-center-1" style={{width: "90%", alignItems: "center"}}>
          <div className="header_tab"> <div className="display-t4-1">{props.data ? "Update Profile" : "Create Profile"}</div></div>
          </div>
          <div id="header_profile" >
          <div id="pp-btn-icon-secondary" onClick={props.close}>
              X
            </div>
          </div>
        </div>
    <div id="home_tab_panel" className="center-v-1"> 
      <div className="logo-container">
        <img
          className="avatar-1"
          src={imgUrlResolver(profDetail.avatarUrl)}
          alt="Snow"
        />
        {/* <div className="top-right" onClick={() => setView(_avatarSelect)}>
          {view == _basic && <i className="btn-circle-1 fa fa-pencil" />}
        </div> */}
      </div>
      <div className="vspace-1" />
      <div className="t4-2">
        <input
          style={{"text-align": "center", border: "1px solid #1098F7", height: "30px", fontSize:"20px", borderRadius: "5px"}}
          placeholder="Enter Name"
          value={profDetail.name}
          onChange={(e) => setProfileAttr("name", e.target.value)}
        />
      </div>
        <div>
          <div className="vspace-1" />
          {/* <div className="nav">
            <div className="category">Choose Profile image</div>
            <button className="btn-circle-1" onClick={() => setView(_basic)}>
              X
            </button>
          </div> */}
          <div className="category">Choose Your Avatar</div>
          <div className="flex-raster-1">
            {profileSampleImages.map((item) => (
              <div className="padding-1">
                <div
                  className="container"
                  onClick={() =>
                    setProfDetail(() => {
                      return { ...profDetail, avatarUrl: item };
                    })
                  }
                >
                  <img className="pp-profile-avatar" src={item} alt="Snow" />
                </div>
              </div>
            ))}
          </div>
          {/* <div className="center-v-1 ">
            <div className="vspace-0" />
            <div className="category">Or</div>
            <div className="vspace-0" />
            <Upload
              onSuccess={(data) =>
                setProfDetail(() => {
                  return { ...profDetail, avatarUrl: data };
                })
              }
            />
          </div> */}
        </div>
      <div className="vspace-0" />
      {/* <div>
        <select
          value={profDetail.relation}
          onChange={(e) => setProfileAttr("relation", e.target.value)}
        >
          <option value="self">Self</option>
          <option value="son">Son</option>
          <option value="daughter">Daughter</option>
        </select>
      </div> */}
      <div className="vspace-1" />

        <div id="pp-btn-primary" onClick={onCreate}>
          {props.data ? "Update" : "Create"}
        </div>
      </div>
    </div>
  );
}
