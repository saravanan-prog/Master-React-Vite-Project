import { useState, useEffect } from "react"
import {fetchApiService} from "../Services/fetch.api.service"

export default function B_UpdatePhase() {

    const [productID, setProductID] = useState(1)
    const [product, setProduct] = useState(null)
    const [error,setError] = useState(false)

    useEffect(()=>{
        fetchApiService(`products/${productID}`)
        .then(response => {
            setProduct(response)
            setError(false)
        })
        .catch(error => setError(true))
    },[productID])



    return (
        <>
            <div className="container">
                <div className="card">

                    <img src={product?.image} alt="product" className=" object-fit-contain" style={{ height: "300px" }} />

                    <div className="h5"> {product?.title} </div>
                    <div className="card-body"> Price {product?.price}</div>
                    <div className="card-body"> Description {product?.description}</div>
                    <div className="card-body"> Ratings {product?.rating?.rate + '/ 5'}</div>


                </div>
                <div className="mt-3">

                    <button
                        onClick={() => setProductID(productID - 1)}
                        disabled={productID === 1}
                    > 
                        Prev Product 
                    </button>

                    <button
                        onClick={() => setProductID(productID + 1)}
                        disabled ={error}

                    > Next Product </button>
                </div>
            </div>


        </>
    )
}