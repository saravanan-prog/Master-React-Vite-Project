import { Container } from "react-bootstrap"
import { useNavigate } from "react-router-dom"


export default function ContactPage(){

    const navigate = useNavigate()

    return(
        <>
            <div className="container">
               <div className="h3">
                  <span> Contact-us </span>
               </div>
                <div className="mt-3">
                    <button onClick ={()=> navigate('/home')}> Back to home </button>
                </div>

            </div>
        
        </>
    )
}