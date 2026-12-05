import { useState,useEffect,useLayoutEffect } from "react"

export default function B_updatingPhase(){


    const [price,setPrice] = useState(100)
    const [tax,setTax] = useState(3)
     

    return(
        <>
            <div className = "container">
                <div className="h3 text-center text-danger text-uppercase">updating phase</div>
               
            </div>
    
        </>
    )
}