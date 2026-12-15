import { useState, useEffect } from "react"
import { fetchApiCall } from "../../../services/fetch.api.service"
import {  useNavigate,useLocation } from "react-router-dom"
import { Button } from "react-bootstrap"



export default function CustomerDetailsPage() {
    const [customer, setCustomer] = useState(null)
    const location = useLocation()
    const navigate = useNavigate()

    const searchPrams = new URLSearchParams(location.search)
    const customerID =  searchPrams.get('customerId')

    console.log("Customer ID====>",customerID)

    useEffect(() => {
        const endpointName = `users/${customerID}`
        fetchApiCall(endpointName, "get")
            .then(response => setCustomer(response))
            .catch(error => console.error(error.message))
    }, [])





    return (
        <>
           

            <div className="container">

                <div className="h4 text-primary">
                    <span>
                         <Button variant="link" onClick={()=>navigate('/customers')}> back </Button>
                    </span>
                    
                    <span className="ms-3"> Customer Details </span>

                </div>

                <div className="h3 text-secondary">
                    {customer?.name.firstname +" "+ customer?.name.lastname}
                </div>
                <div className="mt-5">
                   
                    <div className="d-flex flex-column gap-4">
                        <div>
                            <span className="h5 mt-5">Customer Email</span>
                            <span className="ms-2">{customer?.email}</span>
                        </div>
                        <div>
                            <span className="h5 mt-5">Price</span>
                            <span className="ms-2">{customer?.phone}</span>
                        </div>
                        
                    </div>


                </div>
            </div>




        </>
    )
}