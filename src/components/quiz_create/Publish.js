import React, { useState, useEffect } from "react";
import Description from "./Description";
import Tags from "./Tags";

function Publish(props) {
    
  function syncQuiz(){
    const action = {
      type: "upload"}    
    props.syncQuiz(action, props.quizdata.id)
  }  
  
  function updateInstruction(value){
        console.log(value)
        props.setInstruction(value)
    }

    function updateTags(value){
        console.log(value)
        props.setTags({tags:value})
    }

    function setPublish(attr, value){
        let quizdata = {...props.quizdata}
        quizdata[attr] = value
        props.dispatch({
            nav: props.nav,
            quizdata: quizdata
        })
    }
    function back(){
        let nav = {...props.nav}
        nav.page = "quiz"
        props.dispatch({
            nav: nav,
            quizdata: props.quizdata
        })
    }

  return (
    <div>
      <div className="top">
        <button id="back_button" onClick={() => back()}>
          <i class="fa fa-chevron-left" />
        </button>
      </div>
      Instructions
        <Description
        data = {props.instruction}
        onUpdate= {updateInstruction}
        />
        <Tags
        data={props.tags}
        onUpdate={updateTags}
        />
      <hr />
      publish: <input type="checkbox" onChange={(e)=>setPublish("published", e.target.checked)} checked={props.quizdata.published}/>
      <br />
      expire: <input type="text" onChange={(e)=>setPublish("expire", e.target.value)} value={props.quizdata.expire}/>
      <br />
      result: <input type="text" onChange={(e)=>setPublish("scheduledResult", e.target.value)} value={props.quizdata.scheduledResult}/>
      <br />
  <button onClick={()=>syncQuiz()}>{props.quizdata.published?"Publish":"Save as draft"}</button>
    </div>
  );
}

export default Publish;
