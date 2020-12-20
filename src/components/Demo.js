import React, {useState} from 'react'

function Demo(props) {
    var count = props.initcount;
    const [count1, setCount1] = useState(props.initcount1)
    
    function inc(){
        count = count+1
        //console.log("count", count)
    }

    function inc1(){
        const newCount = count1+1
        setCount1(newCount)
        //console.log("count1", count1)
    }


    return (
        <div>
            <div className="t4-3">Count: {count}</div>
            <button className="btn-circle-1" onClick={()=> inc()}>+</button>
            <div className="vspace-1"></div>
            <div className="t4-3">Count1: {count1}</div>
            <button className="btn-circle-1" onClick={()=> inc1()}>+</button>
        </div>
    )
}

export default Demo
