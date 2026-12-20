import { useRef } from "react"
import { axiosPostApicall } from "../../services/axios.api.service"

export default function B_LoginFormPage(){

    const usenameRef = useRef()
    const passwordRef = useRef()
    const controller = new AbortController()

    const handleSubmit = async (e) =>{
        e.preventDefault()
        const payload = {
            "username":usenameRef.current.value,
            "password":passwordRef.current.value
        }

        const response = await axiosPostApicall('/auth/login',payload,controller.signal)
        console.log("Response====>",response)
    }
    
    return(
        <>
            <div class="container">
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="">Username</label>
                        <input type="text" ref={usenameRef} />
                    </div>
                    <div>
                        <label htmlFor="">Password</label>
                        <input type="text" ref={passwordRef} />
                    </div>
                    <div>
                        <button type="submit">Login</button>
                    </div>
                </form>

            </div>
        </>
    )
}