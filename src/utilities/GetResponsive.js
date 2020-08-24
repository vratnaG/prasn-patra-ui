import React, { useState } from "react";

function getWindowDimensions() {
  const { innerWidth: width, innerHeight: height } = window;
  return {
    width,
    height,
  };
}

function getResponsive(name) {
  const windowDimensions = getWindowDimensions();
  if (windowDimensions.width < 600) {
    return "mv-" + name;
  }
  return "dv-" + name;
}

export default getResponsive;
