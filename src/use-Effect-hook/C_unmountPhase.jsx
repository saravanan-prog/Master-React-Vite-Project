import { useState,useEffect } from "react"

export default function C_unmountPhase(){

    useEffect(()=>{

        return(
            ()=> {
                console.log("Un mount phase is calling....")
            }
        )

    },[])
    
    return(
        <>
            <div className = "container">
                <div className="h3 text-center text-danger text-uppercase">Unmount phase</div>
                <div>
                    <p>Name : Saravanan</p>
                    <p>Age : 28</p>
                    <p>Passion : Teacher</p>
                </div>
            </div>
    
        </>
    )
}