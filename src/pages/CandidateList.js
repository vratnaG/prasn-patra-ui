import React, { useState, useEffect } from 'react'
import CONF from "../config.json"
import axios from "axios"
import imgUrlResolver from '../utilities/api'
import styled from 'styled-components';


const Card = styled.div`
  
  display: flex;
  flex-direction:row;
  align-items: center;
  padding:2px;
  justify-content: space-between;
  background-image: linear-gradient(
    to right,
    rgb(248, 249, 250),
    rgb(255, 255, 255)
  )`;


function CandidateList(props) {
    const [detail, setDetail] = useState(null)
    const curr_date = props.date
    const start_date = new Date(curr_date.getFullYear(), curr_date.getMonth(), props.day).toISOString()
    const end_date = new Date(curr_date.getFullYear(), curr_date.getMonth(), props.day + 1).toISOString()

    console.log(CONF)
    console.log('can-list:', curr_date)
    console.log('can-list:', start_date)
    console.log('can-list:', end_date)
    useEffect(() => {
        const url = `${CONF.baseUrl}user/${props.userId}/prasn-patra/${props.ppId}/candidate-list/?limit=20&start_time=${start_date}&end_time=${end_date}`
        axios.get(url)
            .then((res) => {
                setDetail(res.data)
                console.log('candid_list:', res.data)
            })
            .catch((err) => {
                props.error(err.message)
            })
    }, [])

    return (
        <div>
            <button className="btn-circle-1" onClick={props.close}>X</button>
            {detail ? detail.map((detailinfo) => <div className="summary-card" onClick={() => props.report(detailinfo)}>
                <Card>
                    <div>User:{detailinfo.userName}</div>
                    <div><img className="square-round-1" src={imgUrlResolver(detailinfo.userAvatarUrl)} /></div></Card>
                <div>Date:{new Date(detailinfo.initiatedAt).toLocaleDateString()}</div>
                <div>TIme:{new Date(detailinfo.initiatedAt).toLocaleTimeString()}</div>
            </div>) : null}
        </div>
    )
}

export default CandidateList
