import React, { useContext, useEffect, useState } from 'react'
import { useHistory, useParams } from 'react-router';
import Heading from '../components/Heading'
import { UserContext } from '../PrasnPatraRoutes';
import CONF from "../config.json";
import axios from 'axios'
import CalendarView from './CalendarView';
import CandidateList from './CandidateList';
import { useToasts } from 'react-toast-notifications';
import CandidateReport from './CandidateReport';
import imgUrlResolver from '../utilities/api';
import {authFetch} from '../authProvider.tsx'

const _calenderView = 0
const _candidateView = 1
const _reportView = 2
const _loadingView = 2


function StatsPage() {

    const userProfile = useContext(UserContext)
    // const userProfile = {
    //     userId: "5f4f81e2f7bb967caa4c6a46",
    //     sourceUserId: "guest",
    //     name: "Anand",
    //     avatarUrl: "5f831e91ffdbacb6d859cd6c",
    //   };
    let { ppId } = useParams();
    const [count, setCount] = useState([])
    const history = useHistory();
    const [view, setView] = useState(_loadingView)
    const [date, setDate] = useState(new Date().toISOString())
    const [candidate, setCandidate] = useState(null)
    const curr_date = new Date()
    const curr_month = curr_date.getMonth()
    const curr_year = curr_date.getFullYear()
    const [startdate, setstartDate] = useState(new Date(curr_year, curr_month, '01').toISOString())
    const [enddate, setendDate] = useState(new Date(curr_year, curr_month + 1, '01').toISOString())
    const { addToast } = useToasts();
    const [prasnPatra, setQuizDetail] = useState(null)
    const _startYear = 2020
    const _startMonth = 11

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



    function Datevalue(year, month) {
        setstartDate(new Date(year, month, '01').toISOString());
        setendDate(new Date(year, month + 1, '01').toISOString());
    }

    useEffect(() => {
        const url = `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra/${ppId}/`
        authFetch(url)
        .then(response=>response.json())
            .then((data) => {
                setQuizDetail(data)
                //console.log('quiz-detail', prasnPatra)
            })
            .catch((err) => {
                alert(JSON.stringify(err))
            })
    }, [])

    useEffect(() => {
        //console.log('stas:', startdate)
        //console.log('stas:', enddate)
        const url = `${CONF.baseUrl}user/${userProfile.userId}/prasn-patra/${ppId}/stats-quiz-count/?start_time=${startdate}&end_time=${enddate}`
        authFetch(url)
        .then(res=>res.json())
            .then((data) => {
                setCount(data)
                //console.log('count-list:', data)
                setView(_calenderView)
            })
            .catch((err) => {
                alert(JSON.stringify(err))
            })
    }, [enddate])

    function selectedDate(date) {
        setDate(date);
        setView(_candidateView)
    }

    return (
        <div className="page-container">
            <div className="nav header-1">
                <button onClick={() => history.push("/?view=2")}>
                    <i className="fa fa-chevron-left" />
                </button>
            </div>
            {prasnPatra && <div className="vspace-0">

                <div className="flex-row-1">
                    <div className="logo-container">
                        <img
                            className="logo-wh100"
                            src={imgUrlResolver(prasnPatra.logo)}
                        />
                    </div>
                    <div className="li-content-1">
                        <div className="title">
                            {prasnPatra.title}
                        </div>
                        <div className="category">
                            {prasnPatra.category}
                        </div>
                        <div>{prasnPatra.language}</div>
                    </div>
                </div>
            </div>}

            <Heading>Stats</Heading>
            {/* {view==_loadingView && <Loading/>} */}
            {view == _calenderView && prasnPatra &&
            <CalendarView data={count}
                ppId={ppId}
                protected={prasnPatra.protected?true:false }
                onSelectDate={selectedDate} Datevalue={Datevalue} />}
            {view == _candidateView &&
                <CandidateList userId={userProfile.userId}
                    ppId={ppId} date={date} close={() => setView(_calenderView)}
                    error={(msg) => { setView(_calenderView), tost("error", "Not Available", msg) }}
                    report={(candidateProfile) => { setCandidate(candidateProfile); setView(_reportView) }}
                />}
            {view == _reportView && candidate &&
                <CandidateReport candidateId={candidate.userId}
                    candidateInfo={candidate}
                    close={() => setView(_candidateView)}
                />}

        </div>
    )
}

export default StatsPage
