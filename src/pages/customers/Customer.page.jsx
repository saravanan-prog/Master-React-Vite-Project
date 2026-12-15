import { useState, useEffect } from "react"
import { fetchApiCall } from "../../services/fetch.api.service"
import { Card, Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom"


export default function CustomersPage() {

    const [customerList, setCustomerList] = useState([])
    const navigate = useNavigate()
  

    useEffect(() => {

        const endpointUrl = "users"

        fetchApiCall(endpointUrl, "GET")
            .then((response) => setCustomerList(response))
            .catch((error) => console.error(error))
    }, [])




    return (
        <>
            <div className="container">
                <h1>Customers </h1>
                <div className="d-flex gap-2 flex-wrap mt-4">
                    {(customerList && customerList.length > 0) ?
                        (
                            customerList.map((customer, key) => {
                                return (
                                    <Card style={{ width: '18rem' }}>

                    

                                        <Card.Body>

                                            <Card.Title>{customer?.name.firstname + " " +customer?.name?.lastname }</Card.Title>

                                            <Card.Text>
                                                {customer?.email}
                                            </Card.Text>

                            
                                            <Button 
                                                variant="link" 
                                                onClick={() => navigate(`/customer-details?customerId=${customer?.id}`)}
                                            >
                                               View
                                            </Button>


                                        </Card.Body>

                                    </Card>
                                )
                            })

                        )
                        : (
                            <div className="text-center text-danger"> No Products </div>
                        )}
                </div>


            </div>

        </>
    )
}