import React from 'react'

function QuizTestTop(props) {
    return (
        <div id="home_header">

            <div className="nav">
                <div id="pp-btn-primary" onClick={()=>{confirm("Are You sure want to submit!")? props.submitQuiz(): null}}>
                    Finish
                </div>
                <div id="pp-btn-secondary" className={props.timer.flag}>
                    <i className="fa fa-lg fa-clock-o"/>{"  "+ props.timer.h + ":" + props.timer.m + ":" + props.timer.s}
                </div>
            </div>

        </div>
    )
}

export default QuizTestTop
