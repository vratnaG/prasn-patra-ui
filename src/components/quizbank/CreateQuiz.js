import React from 'react'
import CQTop from './CQTop'
import {useState} from 'react'
const quizInit = {
    "language" : "English",
    "logo" : "http://picsum.photos/150",
    "title" : "Quiz 1",
    "subTitle" : null,
    "sections" : [ ]
}
export default function CreateQuiz() {
    const [quiz, setQuiz] = useState(quizInit)
    return (
        <div>
            <CQTop data={quiz}></CQTop>
        </div>
    )
}
