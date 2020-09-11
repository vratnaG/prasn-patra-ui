import React from 'react'
import Description from '../quiz_test/Description'

function QtInstruction(props) {
    return (
        <div>
            <div className="content-container">
                <div className="left-content"></div>
                <div className='main-content'>
                    <div className="display-t4-1">Instructions</div>
                    <Description data={props.data} />
                    <div className="vspace-1" />
                </div>
                <div className='right-content'></div>
            </div>
            <div className="footer-1 nav"><div className="center-hv-1 btn-psn-btm">
                <button className="btn-round-1" onClick={() => props.start(true)}>Start</button>
            </div></div>
        </div>
    )
}


export default QtInstruction

