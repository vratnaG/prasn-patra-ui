import React, { useState, useEffect, useContext } from "react";
import { useHistory, useParams } from "react-router";
import CONF from "../config.json";
import Report from "../components/reports/Report";
import Loading from "../components/Loading";
import { UserContext } from "../routes";
function QuizReportPage() {
  const userProfile = useContext(UserContext)
  const [result, setResult] = useState(null);
  const [quizdata, setQuizdata] = useState(null);
  const [reportCursor, setReportCursor] = useState(0);

  let { quizId } = useParams();
  const history = useHistory();
  useEffect(() => {
    const evalUrl = CONF.baseUrl +"user/"+userProfile.profile.profile.userId + "/quizbank/" + quizId + "/evaluate"
    const quizUrl = CONF.baseUrl +"user/"+userProfile.profile.profile.userId + "/quizshelf/" + quizId
    fetch(evalUrl)
      .then((response) => response.json())
      .then((data) => {
        setResult(data);
        setReportCursor(Math.max(data.length - 1, 0));
      });

    fetch(quizUrl)
      .then((response) => response.json())
      .then((data) => {
        setQuizdata(data);
      });

    return () => {
      console.log("cleanup");
    };
  }, []);

  function prevReport() {
    const cursor = reportCursor + 1;
    if (cursor < result.length) setReportCursor(cursor);
  }
  function nextReport() {
    const cursor = reportCursor - 1;
    if (cursor >= 0) setReportCursor(cursor);
  }

  return (
    <div>
      <div className="display-t4-1">
        Report Card
        <button
          className="btn-circle-1 float-right"
          onClick={() => history.push("/")}
        >
          X
        </button>
      </div>
      {!(quizdata || result) && <Loading />}
      {quizdata && result && (
        <div>
          <div className="nav">
            <button onClick={() => prevReport()}>
              <i className="fa fa-chevron-left" />
            </button>

            <div className="li-content-1 t4-3">
              {new Date(result[reportCursor].datetime).toString()}
            </div>
            <button onClick={() => nextReport()}>
              <i className="fa fa-chevron-right" />
            </button>
          </div>
          <div className="vspace-1"/>
          <div className="nav t4-3">
            <label>Times Attempted</label>
            <label>{result.length}</label>
          </div>
          <Report data={quizdata.quiz.sections} report={result[reportCursor]} />
        </div>
      )}
    </div>
  );
}

export default QuizReportPage;
