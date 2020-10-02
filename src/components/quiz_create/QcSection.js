import React, { useState } from "react";
import { qcAddQuestion, qcDeleteQuestion } from "../../utilities/QuizCreateUtils";
import Description from "./Description";
import { useTranslation } from "react-i18next";

function QuestionList(props) {
  return (
    <div>
      {props.data.map((item, index) => (
        <div onClick={() => props.onEdit(index)}>
          {index != 0 && (
            <div className="li-sep-1">
              <hr />
            </div>
          )}
          <div className="li-body-1">
            <div className="square-round-1">
              <span>{"Q " + (index + 1)}</span>
            </div>
            <div className="li-content-1">
              <div className="t4-3">{item.questionDescription.text}</div>
              <div className="t4-4">{item.type}</div>
            </div>
            <div className="li-action-1">
              <button onClick={() => props.onEdit(index)}>
                <i className="fa fa-chevron-right" />
              </button>
              {/* <button onClick={() => props.onDeleteSection(index)}>
              <i className="fa fa-trash" />
              </button> */}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
function QcSection(props) {
  const { t } = useTranslation();
  function back() {
    props.dispatch({
      nav: { page: "quiz", sectionId: "NA", questionId: "NA" },
      prasnPatra: props.prasnPatra,
    });
  }

  function editQuestion(index) {
    props.dispatch({
      nav: {
        page: "question",
        sectionId: props.nav.sectionId,
        questionId: index,
      },
      prasnPatra: props.prasnPatra,
    });
  }

  function updateSecDesc(data) {
    props.prasnPatra.sections[props.nav.sectionId].description = data;
    props.dispatch({
      nav: props.nav,
      prasnPatra: props.prasnPatra,
    });
  }

  function addQuestion(sectionId) {
    console.log("section", sectionId);
    props.dispatch({
      nav: {
        page: "question",
        sectionId: sectionId,
        questionId: props.prasnPatra.sections[sectionId].questions.length,
      },
      prasnPatra: qcAddQuestion(sectionId, props.prasnPatra),
    });
  }

  return (
    <div>
      <div className="nav header-1">
        <button onClick={() => back()}>
          <i className="fa fa-chevron-left" />
        </button>
        <div className="flex-raster-1">
          <button>
            Section {props.nav.sectionId + 1}
          </button>
        </div>
        <button className="btn-round-1" onClick={() => { props.syncQuiz({ type: "upload" }, props.prasnPatra.id); back() }}>
          save
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className='main-content'>
          <div className="display-t4-1">Section Description</div>
          <Description
            onUpdate={updateSecDesc}
            data={props.prasnPatra.sections[props.nav.sectionId].description}
          />

          <div className="display-t4-1">{t("questions")}</div>
          <QuestionList
            data={props.prasnPatra.sections[props.nav.sectionId].questions}
            onEdit={editQuestion}
          />

          <div className="vspace-1" />
          <button
            className="btn-round-1"
            onClick={() => addQuestion(props.nav.sectionId)}
          >
            {t("add_question")}
          </button>
          <div className="vspace-1"></div>
          <button className="btn-round-1 danger" onClick={() => props.onDelete(props.nav.sectionId)}>remove</button>
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 nav"><div>Prasn Patra</div><div>v0.0.1</div></div>
    </div>
  );
}

export default QcSection;
