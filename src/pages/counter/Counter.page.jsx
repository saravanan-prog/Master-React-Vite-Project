import { useSelector,useDispatch } from "react-redux"
import { add,sub } from "./counter.slice"

export default function Counter(){

   const count =  useSelector( state => state?.counter?.count )
   const dispatch = useDispatch() 
 
    return(
        <>
            <div className="container">
                <div className="h4 text-center text-secondary">Counter App</div>
                <div className ="mt-3">
                    <span className="h5"> Count : {count} </span>
                </div>
                <div className="mt-3">

                    <button onClick={()=>dispatch(add()) }>Add</button>
                    <button onClick={()=>dispatch(sub()) }>Sub</button>
                    
                </div>
                
            </div>
        </>
    )
}