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
    <div>
      <div className="nav">
        <button onClick={props.close}>
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <Heading>{props.data ? "Update Profile" : "Create Profile"}</Heading>
      <div className="logo-container">
        <img
          className="avatar-1"
          src={imgUrlResolver(profDetail.avatarUrl)}
          alt="Snow"
        />
        <div className="top-right" onClick={() => setView(_avatarSelect)}>
          {view == _basic && <i className="btn-circle-1 fa fa-pencil" />}
        </div>
      </div>
      {view == _avatarSelect && (
        <div>
          <div className="vspace-1" />
          <div className="nav">
            <div className="subtitle">Choose Profile image</div>
            <button className="btn-circle-1" onClick={() => setView(_basic)}>
              X
            </button>
          </div>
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
                  <img className="avatar-1" src={item} alt="Snow" />
                </div>
              </div>
            ))}
          </div>
          <div className="center-v-1 ">
            <div className="vspace-0" />
            <div className="subtitle">Or</div>
            <div className="vspace-0" />
            <Upload
              onSuccess={(data) =>
                setProfDetail(() => {
                  return { ...profDetail, avatarUrl: data };
                })
              }
            />
          </div>
        </div>
      )}
      <div className="vspace-0" />
      <div>
        <input
          placeholder="Name"
          value={profDetail.name}
          onChange={(e) => setProfileAttr("name", e.target.value)}
        />
      </div>
      <div className="vspace-0" />
      <div>
        <select
          value={profDetail.relation}
          onChange={(e) => setProfileAttr("relation", e.target.value)}
        >
          <option value="self">Self</option>
          <option value="son">Son</option>
          <option value="daughter">Daughter</option>
        </select>
      </div>
      <div className="vspace-1" />

      <div className="center-h-1">
        <button className="btn-round-1" onClick={onCreate}>
          {props.data ? "Update" : "Create"}
        </button>
      </div>
    </div>
  );
}
