import { useState } from "react"

export default function DashboardPage( {setLoginStatus} ) {

    return (
        <>
            <div className="text-primary mt-5  h1">
                Dashbaord
            </div>

            <div className="h3 mt-3">
                Hi Welcome to Saravanan !!!
            </div>
            <div className="mt-3">
                <button onClick ={()=>setLoginStatus(false)} > Logout </button>
            </div>
        </>
    )

}