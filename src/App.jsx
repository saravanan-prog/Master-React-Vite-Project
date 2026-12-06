
import { useState } from "react"
import C_unmountPhase from "./use-Effect-hook/C_unmountPhase"

export default function App(){

    const [show,setShow] = useState(true)
    
    return(
        <>
            <div className="container">
                <div className="text-center text-primary h5">Credo SytemZ</div>
            </div>
            <div className="mt-4">
                {show && (
                    <C_unmountPhase />
                )}
                <button onClick ={()=>setShow(!show)}> show / hide </button>
            </div>
            
        </>
    )
}