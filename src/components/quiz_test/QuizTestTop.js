import React from 'react'

function QuizTestTop(props) {
    return (
        <div>

            <div className="nav">
                <button className="btn-round-1" onClick={()=>{confirm("Are You sure want to submit!")? props.submitQuiz(): null}}>
                    Finish
                </button>
                <button className={"btn-round-1 " + props.timer.flag}>
                    <i className="fa fa-lg fa-clock-o"/>{"  "+ props.timer.h + ":" + props.timer.m + ":" + props.timer.s}
                </button>
            </div>

        </div>
    )
}

export default QuizTestTop
