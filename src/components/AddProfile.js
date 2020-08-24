import React, { useState, useContext } from "react";
import { UserContext } from "../routes";

export default function AddProfile(props) {
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("self");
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
      <div className="square-round-1">P1</div>
      <div>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <select value={relation} onChange={(e) => setRelation(e.target.value)}>
          <option value="son">Son</option>
          <option value="daughter">Daughter</option>
        </select>
      </div>
      <button className="btn-round-1" onClick={onCreate}>
        Create
      </button>
    </div>
  );
}
