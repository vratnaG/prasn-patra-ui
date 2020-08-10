import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import CONF from "../../config.json";
import "../../styles/popup.css";
import "../../styles/qc.css";

const initialState = {
  id: null,
  quiz: {
    type: "quiz",
    language: "English",
    logo: "http://picsum.photos/150",
    title: "Quiz Title",
    subTitle: "Sub Title",
    sections: [],
  },
  published: false,
  expire: new Date().toISOString(),
  scheduledResult: new Date().toISOString(),
};

const description = {
  text: "Instructions",
  attachments: [],
};
function QcPage() {
  let history = useHistory();
  const [quizdata, setQuizdata] = useState(initialState);

  console.log("Create New Quiz", quizdata);
  const [logo, setLogo] = useState(false);
  const [loading, setLoading] = useState(false);
  var logoUrl = quizdata.quiz.logo;

  function updateQuiz(attr, value) {
    console.log("updating");
    let newquizdata = { ...quizdata };
    newquizdata.quiz[attr] = value;
    setQuizdata(newquizdata);
  }

  function quiz_init() {
    fetch(CONF.basURL + "/quizbank", {
      method: "POST",
      body: JSON.stringify(quizdata),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("quiz created: ", data);
        init_instr(data.id);
        history.push("/edit/" + data.id);
      });
  }
  function init_instr(id) {
    console.log("inst");
    fetch(CONF.basURL + "/quizbank/" + id + "/tags", {
      method: "POST",
      body: JSON.stringify({ tags: [] }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("tags created: ", data);
      });

    fetch(CONF.basURL + "/quizbank/" + id + "/instructions", {
      method: "POST",
      body: JSON.stringify(description),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("instructions created: ", data);
      });
  }

  return (
    <div>
      <div className="top">
        <button onClick={() => history.push("/")}>
          <i class="fa fa-chevron-left" />
        </button>
      </div>
      <div>
        <img
          id="title_logo"
          className="title_logo"
          src={quizdata.quiz.logo}
          alt="Avatar"
          width="150"
          height="150"
        />
        <button id="edit_logo" onClick={() => setLogo(true)}>
          Edit
        </button>
        {logo && (
          <div className={"popup"}>
            <button onClick={() => setLogo(false)}>cancle</button>
            <input
              type="text"
              placeholder={"enter URL"}
              onChange={(e) => {
                logoUrl = e.target.value;
              }}
            />
            <div>
              <br /> {"or"} <br />
              <input type="file" />
            </div>
            <button
              onClick={() => {
                setLogo(false), updateQuiz("logo", logoUrl);
              }}
            >
              update
            </button>
          </div>
        )}
      </div>
      <div>
        <input
          type="text"
          id="quiz_title"
          value={quizdata.quiz.title}
          placeholder="Enter title"
          onChange={(e) => updateQuiz("title", e.target.value)}
        ></input>
      </div>
      <div>
        <input
          type="text"
          id="quiz_subtitle"
          value={quizdata.quiz.subTitle}
          placeholder="Enter subtitle"
          onChange={(e) => updateQuiz("subTitle", e.target.value)}
        ></input>
      </div>
      <div>
        <select
          id="quiz_language"
          value={quizdata.quiz.language}
          onChange={(e) => updateQuiz("language", e.target.value)}
        >
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
        </select>
      </div>
      <div></div>
      <button onClick={() => quiz_init()}>Create</button>
    </div>
  );
}

export default QcPage;
