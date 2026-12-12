import { useState, useEffect } from "react"
import { fetchApiService } from "../services/fetch.api.service"

export default function A_intialPhase() {

    const [products, setProducts] = useState([])

    useEffect(() => { 

        fetchApiService("products")
        .then(response => setProducts(response))
        .catch(error => console.error(error?.message))

    }, [])




    return (
        <>
            <div className="container">
                <div className="h4 text-success text-center"> Product List </div>
                <div className="products d-flex flex-wrap gap-2">
                    {products.length > 0 ? (

                        products.map((product, key) => (
                            <div key={key} className="card" style={{ width: "200px" }}>
                                <img src={product.image} alt="product" className="card-img-top object-fit-contain" height={150} />
                                <div className="card-title"> {product.title} </div>
                                <div className="card-body">{product.price}</div>
                            </div>
                        ))
                    )
                        :
                        (
                            <div className="h6 text-secondary text-center"> 
                                Product is currently Not available
                            </div>
                        )
                    }
                </div>
            </div>


        </>
    )
}