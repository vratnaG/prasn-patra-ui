import React from 'react'
import {useState} from 'react'
export default function CQTop(props) {
    const [data, setData] = useState(props.data)
    
    return (
        <div>
            <div><img src={data.logo} /><button>edit</button></div>
            <div>
                <div><input placeholder="Title" value={props.data.title}></input></div>
                <div><input placeholder="Sub Title" value={data.subTitle}></input></div>
                <div><select selected={data.language}><option value="Hindi">Hindi</option><option value="English">English</option></select></div>
            </div>
        </div>
    )
}
