
import { useReducer } from "react";
import { reduderFunction } from "./counter.page.action";

export default function Counter(){

    const [count,dispatch] = useReducer(reduderFunction,0)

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
                            onClick={()=>dispatch({type:"Add"})}
                        > Add </button>
                         <button
                            disabled = {count == 0 }
                            onClick={()=>dispatch({type:"Sub"})}
                        > Sub </button>
                        <button
                            onClick={()=>dispatch({type:"Reset"})}
                        >
                            Reset
                        </button>
                    </div>
                    
                </div>
            </div>
        </>
    )
}