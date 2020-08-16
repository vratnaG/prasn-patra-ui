import React, { useState, useEffect } from "react";
import Loading from "../Loading";
import QtInstruction from "./QtInstruction";
import { useParams, useHistory } from "react-router";
import CONF from "../../config.json";
import QtSection from "./QtSection";
import QtQuestion from "./QtQuestion";
import Explorer from "./Explorer";
function QtPage() {
  const history = useHistory();
  const [instructions, setInstructions] = useState({
    text: "",
    attachments: [],
  });
  const [quizdata, setQuizdata] = useState({ quiz: { sections: [] } });
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [nav, setNav] = useState({
    page: "section",
    sectionId: 0,
    questionId: 0,
  });
  const [response, setResponse] = useState({});

  let { quizId } = useParams();

  useEffect(() => {
    fetch(CONF.basURL + "/quizshelf/" + quizId)
      .then((response) => response.json())
      .then((data) => {
        setQuizdata(data), setLoading(false);
      });
    fetch(CONF.basURL + "/quizbank/" + quizId + "/instructions")
      .then((response) => response.json())
      .then((data) => {
        setInstructions(data);
      });

    return () => {
      console.log("cleanup");
    };
  }, []);
  function submitQuiz() {
    fetch(CONF.basURL + "/quizbank/" + quizdata.id + "/evaluate", {
      method: "POST",
      body: JSON.stringify(response),
    })
      .then((response) => response.json())
      .then((data) => {
        history.push("/result/" + quizdata.id);
        // history.push("/feedback?" + JSON.stringify(data));
      });
  }
  function saveResponse(qid, res) {
    let newres = { ...response };
    newres[qid] = res;
    setResponse(newres);
    console.log("res", newres);
  }
  function onNext() {
    if (nav.page == "section") {
      setNav({ page: "question", sectionId: nav.sectionId, questionId: 0 });
      return;
    }
    if (nav.page == "question") {
      let qlen = quizdata.quiz.sections[nav.sectionId].questions.length;

      if (nav.questionId + 1 < qlen) {
        setNav({
          page: "question",
          sectionId: nav.sectionId,
          questionId: nav.questionId + 1,
        });
        return;
      }

      let slen = quizdata.quiz.sections.length;
      if (nav.sectionId + 1 < slen) {
        setNav({
          page: "section",
          sectionId: nav.sectionId + 1,
          questionId: nav.questionId,
        });
        return;
      }
    }
  }

  function onPrev() {
    if (nav.page == "section" && nav.sectionId - 1 >= 0) {
      let questionId =
        quizdata.quiz.sections[nav.sectionId - 1].questions.length - 1;
      setNav({
        page: "question",
        sectionId: nav.sectionId - 1,
        questionId: questionId,
      });
      return;
    }
    if (nav.page == "question" && nav.questionId - 1 >= 0) {
      setNav({
        page: "question",
        sectionId: nav.sectionId,
        questionId: nav.questionId - 1,
      });
      return;
    } else {
      setNav({
        page: "section",
        sectionId: nav.sectionId,
        questionId: nav.questionId,
      });
      return;
    }
  }

  function onNavigate(page, sectionId, questionId) {
    setNav({
      page: page,
      sectionId: sectionId,
      questionId: questionId,
    });
  }
  return (
    <div>
      {loading ? (
        <Loading />
      ) : (
        <div>
          {started == false && (
            <QtInstruction data={instructions} start={setStarted} />
          )}

          {started && nav.page === "section" && (
            <QtSection
              id={nav.sectionId}
              data={quizdata.quiz.sections[nav.sectionId]}
              prev={onPrev}
              next={onNext}
              navigate={onNavigate}
            />
          )}
          {started && nav.page === "question" && (
            <div>
              <div className="nav">
                <button className="btn-round-1" onClick={() => submitQuiz()}>
                  Finish
                </button>
              </div>

              <QtQuestion
                data={
                  quizdata.quiz.sections[nav.sectionId].questions[
                    nav.questionId
                  ]
                }
                response={response}
                saveResponse={saveResponse}
                prev={onPrev}
                next={onNext}
                navigate={onNavigate}
              />
            </div>
          )}
        </div>
      )}
      {started && nav.page === "explorer" && (
        <Explorer
          data={quizdata.quiz.sections}
          nav={nav}
          navigate={onNavigate}
        />
      )}
    </div>
  );
}

export default QtPage;
