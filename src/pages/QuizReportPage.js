import React, { useState, useEffect, useContext } from "react";
import { useHistory, useParams } from "react-router";
import CONF from "../config.json";
import Report from "../components/reports/Report";
import Loading from "../components/Loading";
import { UserContext } from "../routes";
import { Language } from "./LanguagePage";

function QuizReportPage() {
  const userProfile = useContext(UserContext)
  const [result, setResult] = useState(null);
  const [prasnPatra, setPrasnPatra] = useState(null);
  const [reportCursor, setReportCursor] = useState(0);

  let { quizId } = useParams();
  const history = useHistory();
  useEffect(() => {
    const evalUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/quizbank/" + quizId + "/evaluate"
    const quizUrl = CONF.baseUrl + "user/" + userProfile.profile.profile.userId + "/prasn-patra-shelf/" + quizId +"/answers/"
    fetch(evalUrl)
      .then((response) => response.json())
      .then((data) => {
        setResult(data);
        setReportCursor(Math.max(data.length - 1, 0));
      });

    fetch(quizUrl)
      .then((response) => response.json())
      .then((data) => {
        setPrasnPatra(data);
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
    <div className="page-container">
      <div className="header-1 nav">
        <button
          onClick={() => history.push("/")}
        >
          <i className="fa fa-chevron-left" />
        </button>
      </div>
      <div className="content-container">
        <div className="left-content"></div>
        <div className="main-content">
          <div className="display-t4-1">
            Report Card
      </div>
          {!(prasnPatra && result) && <Loading />}
          {prasnPatra && result && (
            <div >
              <div className="flex-space-around">
                <button className="t4-1" onClick={() => prevReport()}>
                  <i className="fa fa-caret-left" />
                </button>

                <div className="btn-circle-1">{reportCursor + 1}</div>
                {/* {new Date(result[reportCursor].datetime).toString()} */}
                <button className="t4-1" onClick={() => nextReport()}>
                  <i className="fa fa-caret-right" />
                </button>
              </div>
              <div className="vspace-1" />
              <Report data={prasnPatra.sections} report={result[reportCursor]} />
            </div>
          )}
        </div>
        <div className='right-content'></div>
      </div>
      <div className="footer-1 center-v-1"><Language /></div>
    </div>
  );
}

export default QuizReportPage;
