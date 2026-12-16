import { Container } from "react-bootstrap"
import { useContext } from "react"
import { Context } from "../../context-store/Customer.page.context"

export default function CustomerList(){

    const data = useContext(Context)

    console.log("customer Data ===>",data)

    return(
        <>
            <Container>
                <h1>Customer List</h1>
            </Container>
        
        </>
    )
}