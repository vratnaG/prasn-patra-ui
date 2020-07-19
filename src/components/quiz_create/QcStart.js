import React, { useState } from "react";
import "../../styles/qcstartpage.css";

function QcStart(props) {
  console.log("start", props.quizdata);
  function addSection() {
    const section = {
      id: props.quizdata.quiz.sections.length,
      description: {
        text: "Section Title",
        attachments: [],
      },
      questions: [],
    };
    let newquizdata = props.quizdata;
    newquizdata.quiz.sections.push(section);
    props.dispatch({
      nav: {
        page: "add_section",
        sectionId: section.id,
        questionId: "NA",
      },
      quizdata: newquizdata,
    });
  }
  function editSection(index) {
    props.dispatch({
      nav: {
        page: "add_section",
        sectionId: index,
        questionId: "NA",
      },
      quizdata: props.quizdata,
    });
  }
  return (
    <div>
      <button id="back_button">Back</button>
      <button
        onClick={() =>
          props.dispatch({
            nav: { page: "create_page", sectionId: "NA", questionId: "NA" },
            quizdata: props.quizdata,
          })
        }
      >
        publish
      </button>
      <div>
        <img
          id="title_logo"
          className="title_logo"
          src={props.quizdata.quiz.logo}
          alt="Avatar"
        />
        <button id="edit_logo">Edit</button>
      </div>
      <div>
        <input
          type="text"
          id="quiz_title"
          value={props.quizdata.quiz.title}
          placeholder="Enter title"
        ></input>
      </div>
      <div>
        <input
          type="text"
          id="quiz_subtitle"
          value={props.quizdata.quiz.subTitle}
          placeholder="Enter subtitle"
        ></input>
      </div>
      <div>
        <select id="quiz_language" value={props.quizdata.quiz.language}>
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
