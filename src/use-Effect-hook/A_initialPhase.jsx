import { useState, useEffect } from "react"

export default function A_initialPhase(){

    const [count,setCount] = useState(0)

    useEffect(()=> {
        setTimeout(()=>{
            setCount(count+25)
        },2000)
    },[])
 

  
    return(
        <>
            <div className = "container">
               <div>
                    <span className = "h6 text-primary text-uppercase">Count: </span>
                    <span> {count} </span>
               </div>
               <div className="mt-3">
                    <button> Addition </button>
                    <button> Subraction </button>
               </div>
            </div>
    
        </>
    )
}