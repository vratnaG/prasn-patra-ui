import React, { useContext, useEffect, useState } from 'react'
import { useHistory, useParams } from 'react-router';
import Heading from '../components/Heading'
import { UserContext } from '../routes';
import CONF from "../config.json";
import axios from 'axios'
import CalendarView from './CalendarView';
import CandidateList from './CandidateList';
import Loading from '../components/Loading';
import { useToasts } from 'react-toast-notifications';
import CandidateReport from './CandidateReport';
const _calenderView = 0
const _candidateView = 1
const _reportView = 2
const _loadingView = 2


function StatsPage() {

    const userProfile = useContext(UserContext)
    let { ppId } = useParams();
    const [count, setCount] = useState([])
    const history = useHistory();
    const [view, setView] = useState(_loadingView)
    const [date, setDate] = useState(new Date().toISOString())
    const [candidate, setCandidate] = useState(null)

    const { addToast } = useToasts();

    function tost(appearance, title, message) {
      // setProtected(true);
      addToast(
        <div>
          <div className="t4-3">{title}</div>
          {message}
        </div>,
        {
          appearance: appearance,
          autoDismiss: true,
        }
      );
    }

    useEffect(() => {
        const url = `${CONF.baseUrl}user/${userProfile.profile.profile.userId}/prasn-patra/${ppId}/stats-quiz-count/?start_time=2020-06-10%2000%3A15%3A27.243860&end_time=2020-12-21%2008%3A10%3A27.243860`
        axios.get(url)
            .then((res) => {
                setCount(res.data)
                console.log(res.data)
                setView(_calenderView)
            })
            .catch((err) => {
                alert(JSON.stringify(err))
            })
    }, [])

    function selectedDate(date){
        setDate(date);
        setView(_candidateView)
    }

    return (
        <div className="page-container">
            <div className="nav header-1">
                <button onClick={() => history.push("/?view=quiz_bank")}>
                    <i className="fa fa-chevron-left" />
                </button>
            </div>
            <Heading>Stats</Heading>
            {/* {view==_loadingView && <Loading/>} */}
            {view==_calenderView && <CalendarView data={count} ppId={ppId} onSelectDate={selectedDate}/> }
            {view == _candidateView && 
            <CandidateList userId={userProfile.profile.profile.userId} 
            ppId={ppId} date={date} close={()=>setView(_calenderView) }
            error={(msg)=>{setView(_calenderView), tost("error", "Not Available", msg)}}
            report={(candidateProfile)=>{setCandidate(candidateProfile); setView(_reportView)}}
            />}
            {view==_reportView && candidate && 
            <CandidateReport candidateId={candidate.userId}
            close={()=>setView(_candidateView)}
            />}
            
        </div>
    )
}

export default StatsPage
