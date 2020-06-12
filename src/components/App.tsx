import React from 'react';
import { JsonForms } from '@jsonforms/react';
import schema from '../mocs/quiz-schema.json';
import {
  materialCells,
  materialRenderers,
} from '@jsonforms/material-renderers';
import QuizBank from './quizbank/QuizBank.tsx';
var quizdata = {};
export class App extends React.Component<any, any>{
    constructor(props: any){
        super(props);
        this.state ={
            userName: "Guest",
            userPublicId: null
        }
    }
    componentDidMount(){
        this.setState({userName: sessionStorage.getItem('userName')})
        this.setState({userPublicId: sessionStorage.getItem('userPublicId')})
        
    }
    logout(){
        this.props.keycloak.logout();
    }
    handleSubmit(event){
        console.debug(quizdata);
        const url = "http://40.119.232.56/prasn-patra/user/"+this.state.userPublicId+"/quizbank";
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 
            'Authorization': 'Bearer '+sessionStorage.getItem('authentication')},
            body: JSON.stringify(quizdata)
        };
        fetch(url, requestOptions)
            .then(response => response.json())
            .then(data => console.debug(data));
    };
    render(){
        return <div>
            <div>Welcome {this.state.userName} <button style={{float: "right"}} onClick={()=>this.logout()}>Logout</button></div>
            <hr></hr>
            <div><QuizBank></QuizBank></div>  
            <hr></hr>
                <JsonForms
            schema={schema}
            data={quizdata}
            renderers={[
              ...materialRenderers,
            ]}
            cells={[
              ...materialCells,
            ]}
            onChange={({ errors, data }) => {
                quizdata=data;
              console.log(data);
            }}
          />
          <button onClick={(e)=>this.handleSubmit(e)}> Create </button>
            </div>
    }
}
export default App;