import { useEffect, useRef} from "react"

export default function A_ReferenceHook(){

    const inputRef = useRef()

    useEffect(()=>{
        console.log("inputRef====>",inputRef)
    },[])

    const handleClick = () => {
        inputRef.current.focus()
        inputRef.current.style.backgroundColor="pink"
        inputRef.current.style.color="white"
        inputRef.current.style.fontSize="32px"
    }
    
    return(
        <>
           <div className="h4 text-center text-primary">useRef Concepts</div>
           <div>
               <input type="text" ref={inputRef} />
               <button onClick = {handleClick}> Click me </button>
           </div>
        </>
    )

}