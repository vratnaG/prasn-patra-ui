import React,{useState} from 'react'
import UserService from './UserService'

function AuthRequired(props) {
    return UserService.authRequire(props.route? props.route:"/")
}
export default AuthRequired
