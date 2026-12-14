import { useState, useEffect } from "react"
import { fetchApiCall } from "../../../services/fetch.api.service"
import {  useNavigate,useLocation } from "react-router-dom"



export default function CustomerDetailsPage() {
    const [customer, setCustomer] = useState(null)
   
    useEffect(() => {
        const endpointName = `users/1`
        fetchApiCall(endpointName, "get")
            .then(response => setCustomer(response))
            .catch(error => console.error(error.message))
    }, [])





    return (
        <>
            <h1>Customer Details</h1>

            <div className="container">
                <div className="h3 text-secondary">{customer?.name.firstname +" "+ customer?.name.lastname}</div>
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