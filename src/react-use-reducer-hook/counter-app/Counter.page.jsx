
import { useState } from "react";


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
                    
                </div>
            </div>
        </>
    )
}