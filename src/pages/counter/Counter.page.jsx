import { useCallback, useState } from "react";
import CalculatorInformation from "./Calculator.information";

export default function Counter(){

    const [count,setCount] = useState(0)
    const [createdBy,setCreatedBy] = useState("saravanan")

    const dispalyAppname = useCallback(() => {
        console.log("this is calculator app")
    },[])

    return(
        <>
            <div className="container">

                <div>
                    <h1 className="text-center"> Calculator</h1>
                    <div className="ms-4">
                        <span className="h6">Count:</span>
                        <span className="ms-2">{count}</span>
                    </div>
                    <div className="mt-2">
                        <button 
                            onClick={()=>setCount(count + 1)}
                            className="btn btn-primary ms-3"
                        >Add Count</button>
                    </div>
                    
                </div>


                <div className="mt-3">

                    <CalculatorInformation 
                        createdBy = {createdBy}
                        dispalyAppname = {dispalyAppname}
                    />

                </div>
            </div>
        </>
    )
}