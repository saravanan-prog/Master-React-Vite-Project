import { useState, useEffect } from "react"
import { fetchApiCall } from "../../../services/fetch.api.service"
import {  useNavigate,useLocation } from "react-router-dom"



export default function CustomerDetailsPage() {
    const [customer, setCustomer] = useState(null)
   

    const location = useLocation()
    const searchParam = new URLSearchParams(location.search)
    const cust_id = searchParam.get('customerId')


   


    useEffect(() => {
        const endpointName = `users/${cust_id}`
        fetchApiCall(endpointName, "get")
            .then(response => setCustomer(response))
            .catch(error => console.error(error.message))
    }, [])



//   {
//     "address": {
//       "geolocation": {
//         "lat": "-37.3159",
//         "long": "81.1496"
//       },
//       "city": "kilcoole",
//       "street": "new road",
//       "number": 7682,
//       "zipcode": "12926-3874"
//     },
//     "id": 1,
//     "email": "john@gmail.com",
//     "username": "johnd",
//     "password": "m38rmF$",
//     "name": {
//       "firstname": "john",
//       "lastname": "doe"
//     },
//     "phone": "1-570-236-7033",
//     "__v": 0
//   },

    return (
        <>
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