import React from 'react'
import TranslationService from '../services/TranslationService'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min'

const langs = [
    {
        code: "en",
        name: "English",
        displayName: "English"
    },
    {
        code: "hi",
        name: "Hindi",
        displayName: "हिंदी"
    },
    {
        code: "te",
        name: "Telugu",
        displayName: "తెలుగు"
    }
] 
function Language() {
    const history = useHistory();
    function setLang(val){
        TranslationService.initLang(val)
        history.push("/")
    }
    return (
        <div>
                {langs.map((item)=>
                <div>
                <button onClick={()=>setLang(item.code)}>{item.displayName}</button>
                </div>)}
        </div>
    )
}

export default Language
