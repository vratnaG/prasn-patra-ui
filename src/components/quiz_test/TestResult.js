import React, { useState, useEffect } from 'react'
import { useHistory, useParams } from 'react-router';
import CONF from '../../config.json'
function TestResult(props) {
const [result, setResult] = useState({})
let { quizId } = useParams();
const history = useHistory();
    useEffect(() => {
        fetch(CONF.basURL + "/quizbank/" + quizId + "/evaluate")
          .then((response) => response.json())
          .then((data) => {
            setResult(data);
          });
    
        return () => {
          console.log("cleanup");
        };
      }, []);
    return (
        <div>
            <p>
                {JSON.stringify(result)}
            </p>
        </div>
    )
}

export default TestResult
