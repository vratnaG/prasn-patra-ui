import React from 'react';
import { jsonformsReducer } from '@jsonforms/core';
import { stringify } from 'querystring';

export class QuizBank extends React.Component<any, any>{
    constructor(props: any){
        super(props);
        this.state ={
            userName: "Guest",
            userPublicId: sessionStorage.getItem('userPublicId'),
            quizes: []
        }
    }
    componentDidMount(){
        this.setState({userName: sessionStorage.getItem('userName')})
        this.setState({userPublicId: sessionStorage.getItem('userPublicId')})
        this.handleSubmit();
    }
    handleSubmit(){
        const url = "http://40.119.232.56/prasn-patra/user/"+this.state.userPublicId+"/quizbank";
        const requestOptions = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json', 
            'Authorization': 'Bearer '+sessionStorage.getItem('authentication')},
        };
        fetch(url, requestOptions)
            .then(response => response.json())
            .then(data => {console.debug(data);
                const quizes = data.map(function (quiz) {
                return <div style={{backgroundColor:"yellow"}}><p>{quiz.id}</p><p>{quiz.title}</p></div>
                });
                this.setState({quizes: quizes});
            });
    };
    render(){
        return <div>
                <div>{this.state.quizes}</div>
            </div>
    }
}
export default QuizBank;