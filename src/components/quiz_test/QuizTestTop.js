import React from 'react'

function QuizTestTop(props) {
    return (
        <div>

            <div className="nav">
                <button className="btn-round-1" onClick={props.submitQuiz}>
                    Finish
                </button>
                <button className={"btn-round-1 " + props.timer.flag}>
                    {props.timer.h + ":" + props.timer.m + ":" + props.timer.s}
                </button>
            </div>

        </div>
    )
}

export default QuizTestTop
