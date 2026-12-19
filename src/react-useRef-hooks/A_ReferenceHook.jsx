import { useRef, useState} from "react"

export default function A_ReferenceHook(){

    const candidateNameref = useRef()
    const [result,setResult]  = useState()
    

    const handleSubmit = () => {
        candidateNameref.current.focus()
        candidateNameref.current.style.backgroundColor = "pink"
        candidateNameref.current.style.color = "white"
        setResult(candidateNameref.current.value)
    }

    return(
        <>
            <div>
                <label htmlFor="candidate-name">Canidadat Name</label>
                <input type="text" ref ={candidateNameref}  id="candidate-name"/>
                <button onClick = {handleSubmit}>Submit</button>
            </div>
            <div>
                <span>Result:</span>
                <span>{result}</span>
            </div>
        </>
    )

}