import React, { useContext, useEffect, useState } from 'react'
import { useHistory, useParams } from 'react-router';
import Heading from '../components/Heading'
import { UserContext } from '../routes';
import CONF from "../config.json";
import axios from 'axios'
import CalendarView from './CalendarView';
import CandidateList from './CandidateList';
function StatsPage() {

    const userProfile = useContext(UserContext)
    let { ppId } = useParams();
    const [count, setCount] = useState([])
    const history = useHistory();

    useEffect(() => {
        const url = `${CONF.baseUrl}user/${userProfile.profile.profile.userId}/prasn-patra/${ppId}/stats-quiz-count/?start_time=2020-06-10%2000%3A15%3A27.243860&end_time=2020-11-21%2008%3A10%3A27.243860`
        axios.get(url)
            .then((res) => {
                setCount(res.data)
                console.log(res.data)
            })
            .catch((err) => {
                alert(JSON.stringify(err))
            })
    }, [])



    return (
        <div className="page-container">
            <div className="nav header-1">
                <button onClick={() => history.push("/?view=quiz_bank")}>
                    <i className="fa fa-chevron-left" />
                </button>
            </div>
            <Heading>Stats</Heading>
            <CalendarView data={count} ppId={ppId} />
            <CandidateList userId={userProfile.profile.profile.userId} ppId={ppId} />
            {/* <table>
                <tr className="summary-card">
                    <td>Date</td>
                    <td>View Count</td>
                </tr>
                {count.map((data, i) =>
                    <tr className={i % 2 ? "summary-card" : "color-card"}>
                        <td>{data.dateDMY}</td>
                        <td>{data.count}</td>
                    </tr>
                )}
            </table> */}
        </div>
    )
}

export default StatsPage
