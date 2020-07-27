import React, { useState } from "react";
import "../../styles/qcstartpage.css";
import "../../styles/popup.css";
import { qcAddSection } from "../Qcutils";
import CONF from "../../config.json";
import Loading from "../Loading";
import { useHistory } from "react-router-dom";

function QcStart(props) {
  console.log("start", props.quizdata);
  const [logo, setLogo] = useState(false);
  const [loading, setLoading] = useState(false);
  var logoUrl = props.quizdata.logo;
  const history = useHistory();

  function updateQuiz(attr, value) {
    let quizdata = props.quizdata;
    quizdata.quiz[attr] = value;
    props.dispatch({
      nav: {
        page: "quiz",
        sectionId: "NA",
        questionId: "NA",
      },
      quizdata: quizdata,
    });
  }

  function addSection() {
    props.dispatch({
      nav: {
        page: "section",
        sectionId: props.quizdata.quiz.sections.length,
        questionId: "NA",
      },
      quizdata: qcAddSection(props.quizdata),
    });
  }

  function editSection(index) {
    props.dispatch({
      nav: {
        page: "section",
        sectionId: index,
        questionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }

  function publish_init() {
    setLoading(true);
    // if(! props.quizdata.id ){
    //   fetch(CONF.basURL+"/quizbank",{
    //     method: 'POST',
    //     body: JSON.stringify(props.quizdata)
    //   }).then(response => response.json())
    //   .then(data => {
    //     console.log( "quiz created: ", data )
    //     const quizdata = {...props.quizdata}
    //     quizdata.id = data.id
    //     props.dispatch({
    //       nav: { page: "publish", sectionId: "NA", questionId: "NA", optionId: "NA"  },
    //       quizdata: quizdata,
    //     })
    //   });
    // }
    props.dispatch({
      nav: {
        page: "publish",
        sectionId: "NA",
        questionId: "NA",
        optionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }

  return (
    <div>
      {loading && <Loading />}
      <button id="back_button" onClick={() => history.push("/")}>
        Back
      </button>
      <button onClick={() => publish_init()}>publish</button>
      <div>
        <img
          id="title_logo"
          className="title_logo"
          src={props.quizdata.quiz.logo}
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
          value={props.quizdata.quiz.title}
          placeholder="Enter title"
          onChange={(e) => updateQuiz("title", e.target.value)}
        ></input>
      </div>
      <div>
        <input
          type="text"
          id="quiz_subtitle"
          value={props.quizdata.quiz.subTitle}
          placeholder="Enter subtitle"
          onChange={(e) => updateQuiz("subTitle", e.target.value)}
        ></input>
      </div>
      <div>
        <select
          id="quiz_language"
          value={props.quizdata.quiz.language}
          onChange={(e) => updateQuiz("language", e.target.value)}
        >
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>
      </div>
      <div>
        <hr></hr>
        {props.quizdata.quiz.sections.map((item, index) => (
          <div>
            {"Section " + (index + 1)}{" "}
            <button onClick={() => editSection(index)}>Edit</button>
            <button onClick={() => props.onDeleteSection(index)}>Delete</button>
            <br></br>
            {item.description.text}
          </div>
        ))}
        <button onClick={() => addSection()}>add section</button>
      </div>
    </div>
  );
}

export default QcStart;
