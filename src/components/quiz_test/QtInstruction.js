import React from "react";
import imgUrlResolver from "../../utilities/api";
import Description from "../quiz_test/Description";

function QtInstruction(props) {
  return (
    <div>
      <div id="home_header">
        <div id="header_tabs">
          <div className="display-t4-1">Instructions</div>
        </div>
        <div id="header_profile">
            <img
              id="header_profile_logo"
              src={imgUrlResolver(""+props.logo)}
            />
          <label id="header_profile_text">{props.name}</label>
        </div>
      </div>
      <div id="home_tab_panel">
        <div className="home_tab_panel">
          <Description data={props.data} />
          <div className="vspace-1" />
        </div>
      </div>
        <div id="test-question-iterator" className="center-v-1">
          <div id="pp-btn-primary" onClick={() => props.start(true)}>
            Start
          </div>
      </div>
    </div>
  );
}

export default QtInstruction;
