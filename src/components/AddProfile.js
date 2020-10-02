import React, { useState, useContext } from "react";
import { UserContext } from "../routes";
import Upload from "./Upload";
import imgUrlResolver from "../utilities/api";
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
      <div className="display-t4-1">{props.data ? "Update Profile" : "Create Profile"}</div>
      <div className="container">
        <img
          className="avatar-1"
          src={imgUrlResolver(profDetail.avatarUrl)}
          alt="Snow"
        />
        <div
          className="holder center-h-1"
          onClick={() => setView(_avatarSelect)}
        >
          {view == _basic && <i className="btn-circle-1 fa fa-pencil" />}
        </div>
      </div>
      {view == _avatarSelect && (
        <div>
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
          <div className="subtitle">Or</div>
          <Upload
            onSuccess={(data) =>
              setProfDetail(() => {
                return { ...profDetail, avatarUrl: data };
              })
            }
          />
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
      <button className="btn-round-1" onClick={onCreate}>
        {props.data ? "Update" : "Create"}
      </button>
    </div>
  );
}
