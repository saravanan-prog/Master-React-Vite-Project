import { useRef } from "react"

export default function B_CounterProgram(){

   
       const count    = useRef(0)
       const countRef = useRef()
       
       
   
       const addCount = () => {
          count.current = count.current + 1
          countRef.current.innerText =  count.current
       }
   
       return(
           <>
              <div className="h4 text-center text-primary">useRef Calculator</div>
              <div>
                   <span>count:</span>
                   <span ref={countRef} className="m-3"> {count?.current}</span>
                   <button onClick = {addCount} className="ms-4">Add count</button>
              </div>
           </>
       )

}