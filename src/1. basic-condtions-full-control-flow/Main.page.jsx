import { useState } from "react"

import DashboardPage from "./DashboardPage"
import LoginForm from "./LoginForm"

export default function MainPage(){

    const [loginStatus,setLoginStatus] = useState(false)

    if(!loginStatus)

        return(
            <>
                <div className="container">
                    <LoginForm setLoginStatus = {setLoginStatus}/>
                </div>
            </>
        )
    else
        return(
            <>
                <div className="container">
                    <DashboardPage setLoginStatus = {setLoginStatus} />
                </div>
            </>
        )
}