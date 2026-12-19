import { Container } from "react-bootstrap"
import CustomerList from "./customer.list"

export default function CustomerPage(){

    return(
        <>
            <div className="container">
                <div className="h1 text-primary">Customer Page</div>

              
                    <CustomerList />
                
                
            </div>
        
        </>
    )
}