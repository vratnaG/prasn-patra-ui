import React from "react";
import Language from "./LanguagePage";

function IntroPage() {
  return (
    <div>
      <div>
        <video width="320" height="240" controls>
        {/* <source src={imgUrlResolver("5f4005746c934682e2f28b72")} type="video/mp4" /> */}
          <source src="/src/assets/prasn-patra.mov" type="video/mp4" />
          <source src="movie.ogg" type="video/ogg" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div>
        <button className="btn-round-1">Sign up/ Register</button>
      </div>
      <Language loc={"/"}/>
    </div>
  );
}

export default IntroPage;
