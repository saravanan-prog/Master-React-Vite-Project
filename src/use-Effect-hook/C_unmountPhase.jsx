import { useState,useEffect } from "react"

export default function C_unmountPhase(){

    useEffect(()=>{
        console.log("Initial phase is calling...")
        return(
            () => {
                console.log("un mount phase is calling")

                //cleaning opeartion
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