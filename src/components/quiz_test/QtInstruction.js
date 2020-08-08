import React from 'react'
import Description from '../quiz_test/Description'

function QtInstruction(props) {
    return (
        <div>
            <Description data= {props.data}/>
            <button onClick={()=>props.start(true)}>Start</button>
        </div>
    )
}


export default QtInstruction

