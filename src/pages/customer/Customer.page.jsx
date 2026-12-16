import { Container } from "react-bootstrap"
import CustomerList from "./customer.list"
import CustomerPageContext from "../../context-store/Customer.page.context"

export default function CustomerPage(){

    return(
        <>
            <div className="container">
                <div className="h1 text-primary">Customer Page</div>

                <CustomerPageContext>
                    <CustomerList />
                </CustomerPageContext>
                
            </div>
        
        </>
    )
}