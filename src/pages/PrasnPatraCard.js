import { yellow } from "@material-ui/core/colors";
import React from "react";
import "../styles/prasnpatracard.css";
function PrasnPatraCard(props) {
    function truncate(str, n){
        return (str.length > n) ? str.substr(0, n-1) + '&hellip;' : str;
      };
  return (
    <div id="pp-display-card">
      <div id="pp-overall">
        <div id="pp-title-logo">
          <img className="pp-card-logo" src="http://picsum.photos/200/" />
          <div id="pp-title-category">
            <div id="pp-title">
              <label>

                  {truncate(props.title, 60)}
                
              </label>
            </div>
            <div id="pp-category-rating">
              <div>
                <i className="fa fa-lock" style={{ paddingRight: "15px" }} />
                <label>UPSC</label>
              </div>
              <div>
                <i className="fa fa-star" style={{ color: "#F9C40A" }} />
                <label>--</label>
              </div>
            </div>
          </div>
        </div>
        <div id="pp-info">
          <div id="pp-info-label">
            <i className="fa fa-clock-o" /> Time 30 min
          </div>
          <div id="pp-info-label">
            <i className="fa fa-file-text" /> <label>Questions 100</label>
          </div>
          <div id="pp-info-label">
            <i className="fa fa-file" /> <label>Score 100</label>
          </div>
        </div>
        <div id="pp-tag-n-action">
          <div>
            <label id="pp-tags">tag1</label>
            <label id="pp-tags">tag2</label>
          </div>
          <div>
            <i className="fa fa-trash" style={{ paddingLeft: "15px", cursor: "pointer" }} />
            <i className="fa fa-share" style={{ paddingLeft: "15px", cursor: "pointer" }} />
          </div>
        </div>
      </div>
      <div id="pp-action">
        <div id="pp-btn-test">Take Test</div>
        <div id="pp-btn-test">Report</div>
      </div>
    </div>
  );
}

export default PrasnPatraCard;
