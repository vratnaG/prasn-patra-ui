import React from 'react'
import { useHistory } from 'react-router'

function QuizDetailPage() {
    const history = useHistory();
    return (
        <div>
            <button onClick={()=>history.goBack()}>Back</button>
            QuizDetailPage 
        </div>
    )
}

export default QuizDetailPage
