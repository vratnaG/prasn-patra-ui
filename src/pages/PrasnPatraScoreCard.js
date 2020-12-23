import React, { useState, useEffect, useContext } from "react";
import { useHistory, useParams } from "react-router";
import CONF from "../config.json";
import Report from "../components/reports/Report";
import Loading from "../components/Loading";
import { UserContext } from "../PrasnPatraRoutes";
import { Language } from "./LanguagePage";
import axios from "axios";
import AnsDesc from "../components/reports/AnsDesc";
import {authFetch} from "../authProvider.tsx";
function QuizReportPage() {
  const userProfile = useContext(UserContext)
  // const userProfile = {
  //   userId: "5f4f81e2f7bb967caa4c6a46",
  //   sourceUserId: "guest",
  //   name: "Anand",
  //   avatarUrl: "5f831e91ffdbacb6d859cd6c",
  // };
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [result, setResult] = useState(null);
  const [prasnPatra, setPrasnPatra] = useState(null);
  const [reportCursor, setReportCursor] = useState(0);
  const [detailView, setDetailView] = useState(false)
  const [comingSoon, setComingSoon] = useState(false)

  let { ppId } = useParams();
  const history = useHistory();
  useEffect(() => {
    const evalUrl =
      `${CONF.baseUrl}user/${userProfile.userId}/quizbank/${ppId}/evaluate`;
    const quizUrl =
      `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra-shelf/${ppId}/answers/`;
    authFetch(evalUrl)
      .then(res => res.json())
      .then((data) => {
        if (typeof data === 'string' || data instanceof String){
          setComingSoon(data)
        }
        else{
          setResult(data);
          setReportCursor(Math.max(data.length - 1, 0));
        }
      })
      .catch((err) => {
        alert("err.message");
      });
    authFetch(quizUrl)
    .then(response => response.json())
      .then((data) => {
        setPrasnPatra(data);
      })
      .catch((err) => {
        alert(JSON.stringify(err));
      });

    return () => {
      //console.log("cleanup");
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

  function nextQues() {
    window.scroll(0,0)
    if(!detailView) return
    const maxSec = prasnPatra.sections.length - 1;
    const maxQuesSec =  prasnPatra.sections[detailView.sec].questions.length - 1;
    if(detailView.sec == maxSec && detailView.ques == maxQuesSec) return 
    if(detailView.ques < maxQuesSec){
      const sec = detailView.sec;
      const ques = detailView.ques + 1
      const data = prasnPatra.sections[sec].questions[ques]
      setDetailView({sec, ques, data})
      return
    }
    const sec = detailView.sec + 1;
    const ques = 0
    const data = prasnPatra.sections[sec].questions[ques]
    setDetailView({sec, ques, data})

  }
  function prevQues() {
    window.scroll(0,0)
    if(!detailView) return
    if(detailView.sec == 0 && detailView.ques == 0) return 
    if(detailView.ques == 0){
      const sec = detailView.sec - 1;
      const ques = prasnPatra.sections[sec].questions.length - 1
      const data = prasnPatra.sections[sec].questions[ques]
      setDetailView({sec, ques, data})
      return
    }
    const sec = detailView.sec;
    const ques = detailView.ques - 1
    const data = prasnPatra.sections[sec].questions[ques]
    setDetailView({sec, ques, data})

  }


function handleTouchStart(e) {
    setTouchStart(e.targetTouches[0].clientX);
}

function handleTouchMove(e) {
    setTouchEnd(e.targetTouches[0].clientX);
}

function handleTouchEnd() {
    if (touchStart - touchEnd > 100) {
        // do your stuff here for left swipe
        prevReport()
    }

    if (touchStart - touchEnd < -100) {
        // do your stuff here for right swipe
        nextReport();
    }
}

  return (
    <div>
      <div id="view">
      {detailView &&
            <AnsDesc
              section={detailView.section}
              data={detailView.data}
              response={result[reportCursor].userResponse}
              nextQues={nextQues}
              prevQues={prevQues}
              questionWise={result[reportCursor].questionWise}
              close={()=>setDetailView(false)}
            />}
      {!detailView && <div id="home_header">
        <div id="header_tabs">
          <div className="header_tab">
            <h1>Score Card</h1>
          </div>
        </div>
        <div id="header_profile">
          <div id="pp-btn-icon-secondary" onClick={() => history.push("/")}>
            X
          </div>
        </div>
      </div>}
      <div id="home_tab_panel">
        <div className="home_tab_panel" >
          {!((prasnPatra && result) || comingSoon) && <Loading />}
          {comingSoon? "Result is comming soon "+ comingSoon: null}
          {prasnPatra && !comingSoon && result && detailView == false &&(
            <div>
              <div className="flex-space-around">
                <h1 onClick={() => nextReport()}>
                  <i className="fa fa-caret-left" />
                </h1>
                <div id="pp-btn-icon-secondary">{reportCursor + 1}</div>
                {/* {new Date(result[reportCursor].datetime).toString()} */}

                <h1 onClick={() => prevReport()}>
                  <i className="fa fa-caret-right" />
                </h1>
              </div>
              <div className="vspace-1" />
              <Report
                data={prasnPatra.sections}
                report={result[reportCursor]}
                showDetail={(e)=>setDetailView(e)}
              />
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizReportPage;
