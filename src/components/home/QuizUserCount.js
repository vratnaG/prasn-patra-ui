import React, { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import CONF from "../../config.json";
import { UserContext } from '../../routes';
import { Bar } from 'react-chartjs-2';


function QuizUserCount(props) {
    const userProfile = useContext(UserContext)
    const quiz_id = '5f773c52f8be4f96b7cacd10'
    const [count, setCount] = useState([])
    const url = `${CONF.baseUrl}user/5f81958fb8268d488d534158/prasn-patra/5f773c52f8be4f96b7cacd10/stats-quiz-count/?start_time=2020-10-11%2000%3A15%3A27.243860&end_time=2020-10-21%2008%3A10%3A27.243860`
    useEffect(() => {
        axios.get(url)
            .then((res) => {
                setCount(res.data)
                console.log(res.data)
            })
            .catch((err) => {
                alert(JSON.stringify(err))
            })
    }, [])

    return (
        <div>
            {count.map((data) => <div>{data.count} {data.dateDMY}</div>)}
            <BarExample />
        </div>
    )
}

export default QuizUserCount

function BarExample() {
    // set data
    const [barData, setBarData] = useState({
        labels: ['label 1', 'label 2', 'label 3', 'label 4'],
        datasets: [
            {
                label: 'test label',
                data: [
                    48,
                    35,
                    73,
                    82
                ],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)'
                ],
                borderWidth: 3
            }
        ]
    });
    // set options
    const [barOptions, setBarOptions] = useState({
        options: {
            scales: {
                yAxes: [
                    {
                        ticks: {
                            beginAtZero: true
                        }
                    }
                ]
            },
            title: {
                display: true,
                text: 'Data Orgranized In Bars',
                fontSize: 25
            },
            legend: {
                display: true,
                position: 'top'
            }
        }
    });

    // return chart
    return (
        <div className="BarExample">
            <Bar
                data={barData}
                options={barOptions.options} />
        </div>
    );
}