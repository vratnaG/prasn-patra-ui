import React from 'react'

function Description(props) {
    return (
        <div>
            <input type="text" placeholder="Text" value={props.data.text}/>
            {props.data.attachments.map((item)=><div>
                {item.type=="text" && <div width="100%"><input type="text" value={item.data} width="100%"/><button>Delete</button></div>}
                {item.type=="image" && <div><img src={item.data}/><button>Delete</button></div>}
            </div>)}
            <button>Attachments</button>
        </div>
    )
}

export default Description