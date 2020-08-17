import React from 'react'
import Description from '../quiz_test/Description'

function QtInstruction(props) {
    return (
        <div>
            <Description data={props.data} />
            <div className="vspace-1" />

            <div className="center-hv-1 btn-psn-btm">
                <button className="btn-round-1" onClick={() => props.start(true)}>Start</button>
            </div>

        </div>
    )
}


export default QtInstruction

