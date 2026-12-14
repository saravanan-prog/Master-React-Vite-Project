import { useState, useEffect } from "react"
import { Button } from "react-bootstrap"
import { fetchApiCall } from "../../../services/fetch.api.service"

import { useParams, useNavigate } from "react-router-dom"



export default function ViewProductpage() {
    const [product, setProduct] = useState(null)
    const params  = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const endpointName = `products/${params?.productID}`
        fetchApiCall(endpointName, "get")
            .then(response => setProduct(response))
            .catch(error => console.error(error.message))
    }, [])




    return (
        <>
            
            <div className="container">
                <div className="h3 text-secondary">
                    <Button variant="link" onClick={() => navigate('/products')}>
                            Back
                     </Button>
                    {product?.title}
                </div>
                <div className="mt-5 d-flex gap-5">
                    <div>
                        
                        <img 
                            src={product?.image} 
                            height={100}
                            width={100}
                        />
                    </div>
                    <div className="d-flex flex-column gap-4">
                        <div>
                            <span className="h5 mt-5">Description</span>
                            <span className="ms-2">{product?.description}</span>
                        </div>
                        <div>
                            <span className="h5 mt-5">Price</span>
                            <span className="ms-2">{product?.price}</span>
                        </div>
                        <div>
                            <span className="h5 mt-5">Ratings</span>
                            <span className="ms-2">{product?.rating?.rate} / 5 </span>
                        </div>
                    </div>


                </div>
            </div>




        </>
    )
}