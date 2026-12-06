import { useState,useEffect } from "react"

export default function B_updatingPhase(){


    const [price,setPrice] = useState(100)
    const [tax,setTax] = useState(3)
     
    

    
    return(
        <>
            <div className = "container">
                <div className="h3 text-center text-danger text-uppercase">updating phase</div>
                <div className="mt-2">
                    <div>
                        <span className="fs-5 text-secondary">Price:</span>
                        <span className="ms-3">{price}</span>
                    </div>
                    <div>
                        <span className="fs-5 text-secondary">Tax:</span>
                        <span className="ms-3">{tax}</span>
                    </div>
                </div>
                <div className="mt-3">
                    <button onClick = {()=>setPrice( price + 10 )}> Increase Price </button>
                </div>
            </div>
    
        </>
    )
}