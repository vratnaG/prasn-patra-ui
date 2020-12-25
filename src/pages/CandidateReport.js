import React, { useState, useEffect, useContext } from "react";
import { useHistory, useParams } from "react-router";
import CONF from "../config.json";
import Report from "../components/reports/Report";
import Loading from "../components/Loading";
import { UserContext } from "../PrasnPatraRoutes";
import { Language } from "./LanguagePage";
import imgUrlResolver from "../utilities/api";
import{authFetch} from '../authProvider.tsx';
import AnsDesc from "../components/reports/AnsDesc";

function CandidateReport(props) {
  const userProfile = useContext(UserContext)
  const [result, setResult] = useState(null);
  const [prasnPatra, setPrasnPatra] = useState(null);
  const [reportCursor, setReportCursor] = useState(0);
  const [detailView, setDetailView] = useState(false)
  const [comingSoon, setComingSoon] = useState(false)

  let { ppId } = useParams();
  const history = useHistory();
  useEffect(() => {
    const evalUrl = CONF.baseUrl + "user/" + userProfile.userId + "/prasn-patra/" + ppId + "/evaluate/"
    const quizUrl = CONF.baseUrl + "user/" + userProfile.userId + "/prasn-patra/" + ppId + "/"
    authFetch(evalUrl, {
      method: 'POST',
      body: JSON.stringify({userId: props.candidateId})
    })
      .then((response) => response.json())
      .then((data) => {
        if (typeof data === 'string' || data instanceof String){
          setComingSoon(data);
        }
        setResult(data);
        const cursor = data.map(e => e.sessionId).indexOf(props.candidateInfo.id) || 0;
        setReportCursor(cursor);
      });

      authFetch(quizUrl)
      .then((response) => response.json())
      .then((data) => {
        setPrasnPatra(data);
      });

    return () => {
      //console.log("cleanup");
    };
  }, []);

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
          onClick={() => props.close()}
        >
          <i className="fa fa-arrow-left" />
        </button>
        <label>Report Card</label>
      </div>
      
      <div className="flex-row-1">
        <div className="logo-container">
          <img
            className="logo-wh100"
            src={imgUrlResolver(props.candidateInfo.userAvatarUrl)} />
        </div>
        <div className="li-content-1">
          <div className="title">
            {props.candidateInfo.userName}
          </div>
          <div className="category">
            {props.candidateInfo.id}
          </div>
        </div></div>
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
      <div className="footer-1 center-v-1"><Language /></div>
    </div>
  );
}

export default CandidateReport;
