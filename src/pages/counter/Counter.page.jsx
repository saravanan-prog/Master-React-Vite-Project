import { useEffect } from "react"
import { useSelector,useDispatch } from "react-redux"
import { add,sub } from "./counter.slice"

export default function Counter(){

    const storeData = useSelector(state => state)
    const count = storeData?.counter?.count
    const dispatch = useDispatch()

  

    return(
        <>
            <div className="container">
                <div className="h4 text-center text-secondary">Counter App</div>
                <div className ="mt-3">
                    <span className="h5"> Count : {count} </span>
                </div>
                <div className="mt-3">
                    <button onClick={()=>dispatch(add())}> ADD </button>
                    <button onClick={()=>dispatch(sub())}> SUB </button>
                    
                </div>
                
            </div>
        </>
    )
}