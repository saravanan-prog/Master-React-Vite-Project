import { Container } from "react-bootstrap"
import { useNavigate } from "react-router-dom"

export default function HomePage(){
    
    const navigate = useNavigate()

    return(
        <>
            <Container>
                <h1>Home Page</h1>
                <button 
                  onClick = {()=>navigate("/about")}   
                > 
                    Go to about 
                </button>
            </Container>
        
        </>
    )
}