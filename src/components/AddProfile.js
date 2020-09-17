import React, { useState, useContext } from "react";
import { UserContext } from "../routes";
import Upload from "./Upload";
import imgUrlResolver from '../utilities/api';

export default function AddProfile(props) {
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("self");
  const [propic, setPropic] = useState('');

  function onSuccess(data) {
    setPropic(data);
  }

  function onCreate() {
    const profile = {
      name: name,
      relation: relation,
    };
    props.onCreate(profile);
  }
  return (
    <div>
      <div className="nav">
        <button onClick={props.close}>
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <div>
        {propic ?
          <div className="center-h-1"><img className="top-logo-1" height="80px" width="80px" src={imgUrlResolver(propic)} />
          </div>
          : <Upload onSuccess={onSuccess} />}
      </div>
      <div className="display-t4-1">Create Profile </div>
      <div className="square-round-1">{name ? name[0] : "P"}</div>
      <div className="vspace-0" />
      <div>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="vspace-0" />
      <div>
        <select value={relation} onChange={(e) => setRelation(e.target.value)}>
          <option value="self">Self</option>
          <option value="son">Son</option>
          <option value="daughter">Daughter</option>
        </select>
      </div>
      <div className="vspace-1" />
      <button className="btn-round-1" onClick={onCreate}>
        Create
      </button>
    </div>
  );
}
