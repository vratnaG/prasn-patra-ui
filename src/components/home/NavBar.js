import React from "react";
import "../../styles/navbar.css";
import PpLogo from "../../assets/PpLogo";
import shareLogo from "../../assets/ShareLogo";

function NavBar() {
  return (
    <div className="">
      <div className="header" role="banner" aria-label="Header">
        <div className="logocontainer">
          <a className="logo" href="http://localhost:8080" target="_self">
            <PpLogo />
          </a>
          <a
            href="http://localhost:8080"
            target="_self"
            className="prasnheader"
          >
            <h1 className="pagename">Prasn-Patra</h1>
          </a>
          <div className="headerbutton">
            <div
              className="headerdiv"
              tabindex="0"
              role="button"
              aria-label="Share icon"
            ></div>
          </div>
        </div>
        <div className="spacer"></div>
        {shareLogo()}
        {shareLogo()}
        {shareLogo()}
      </div>
    </div>
  );
}

export default NavBar;
