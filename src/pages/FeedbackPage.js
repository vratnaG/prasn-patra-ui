import React from 'react'
import Heading from '../components/Heading'

export default function FeedbackPage() {
    return (
        <div>
            <Heading>Feedback</Heading>
            <button><i className="fa fa-3x fa-thumbs-up" aria-hidden="true"/></button>
            <button><i className="fa fa-3x fa-thumbs-down" aria-hidden="true"/></button>
            <div className="vspace-1"/>
            <button className="btn-round-1">Submit</button>
            <div className="vspace-1"/>
            <a>Skip</a>
        </div>
    )
}
