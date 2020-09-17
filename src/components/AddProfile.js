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
export default function AddProfile(props) {
  const [profDetail, setProfDetail] = useState(
    props.data ? props.data : initialProfile
  );

  function setProfileAttr(attr, value){
    let profile = {...profDetail};
    profile[attr] = value;
    setProfDetail(profile)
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
      <div className="display-t4-1">Create Profile </div>
      <div className="container">
        <img
          className="avatar-1"
          src={imgUrlResolver(profDetail.avatarUrl)}
          alt="Snow"
        />
        <div className="holder center-h-1">
          
          <Upload
            onSuccess={(data) =>
              setProfDetail(() => {
                return { ...profDetail, avatarUrl: data };
              })
            }
            for={<i className="btn-circle-1 fa fa-pencil" />}
          />
        </div>
      </div>
      <div className="vspace-0" />
      <div>
        <input
          placeholder="Name"
          value={profDetail.name}
          onChange={(e) => setProfileAttr("name", e.target.value)
          }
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
        {props.data?"Update":"Create"}
      </button>
    </div>
  );
}
