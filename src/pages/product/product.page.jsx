import { useState, useEffect } from "react"
import { fetchApiCall } from "../../services/fetch.api.service"
import { Card, Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom"


export default function Product() {

    const [productList, setProductList] = useState([])
    const navigate = useNavigate()

    useEffect(() => {

        const endpointUrl = "products"

        fetchApiCall(endpointUrl, "GET")
            .then((response) => setProductList(response))
            .catch((error) => console.error(error))
    }, [])




    return (
        <>
            <div className="container">
                <h1>Product Page</h1>
                <div className="d-flex gap-2 flex-wrap">
                    {(productList && productList.length != 0) ?
                        (
                            productList.map((product, key) => {
                                return (
                                    <Card style={{ width: '18rem' }}>

                                        <Card.Img
                                            variant="top"
                                            src={product?.image}
                                            style={{ objectFit: "contain", height: "300px" }}
                                        />

                                        <Card.Body>

                                            <Card.Title>{product?.title}</Card.Title>

                                            <Card.Text>
                                                {product?.price}
                                            </Card.Text>

                                            <Button variant="primary">
                                                Buy Now
                                            </Button>
                                            <Button 
                                                variant="link" 
                                                onClick={() => navigate(`/viewFullProduct/${product?.id}`)}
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