import React from "react";
import "../styles/loading.css";
import PpLogo from "../assets/PpLogo";

export default function Loading() {
  return (
    <div className="center-hv-1">
      <div className="loader">
        <PpLogo />
      </div>
    </div>
  );
}
