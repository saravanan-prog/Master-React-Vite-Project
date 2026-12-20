
import { useReducer, useState } from "react";

export default function Counter(){

    const [count,setCount] = useState(0)

    return(
        <>
            <div className="container">
                <div className="h1 text-center mt-3">Counter Application</div>
                <div className="mt-3">
                    <div>
                        <span className="h6">Conunt:</span>
                        <span className="ms-3">{count}</span>
                    </div>
                    <div className="mt-3">
                        <button
                            onClick={()=>setCount(count + 1)}
                        > Add </button>
                         <button
                            disabled = {count == 0 }
                            onClick={()=>setCount(count - 1)}
                        > Sub </button>
                        <button
                            onClick={()=>setCount(0)}
                        >
                            Reset
                        </button>
                    </div>
                    
                </div>
            </div>
        </>
    )
}