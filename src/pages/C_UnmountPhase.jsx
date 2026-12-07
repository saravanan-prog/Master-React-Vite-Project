import { useState,useEffect } from "react"
import {fetchApiService} from '../services/fetch.api.service'

export default function C_UnmountPhase(){

    const [products,setProducts] = useState([])

    useEffect(()=>{

        const controller = new AbortController()

        fetchApiService('products',"get",undefined,controller.signal)
        .then((data) => setProducts(data))

        /* cleanup - Unmount phase */
        return(
            ()=>{
                controller.abort()
            }
        )

    },[])

    return (
        <>
          
            <div className="container">
                <div className="h6 text-secondary text-center"> Product List </div>
                <div className="products d-flex flex-wrap gap-2">
                    {products.map((product,key)=>(
                        <div key={key} className="card" style={{width:"200px"}}>
                            <img src={product.image} alt="product" className="card-img-top object-fit-contain" height={150} />
                            <div className="card-title"> {product.title} </div>
                            <div className="card-body">{product.price}</div>
                        </div>
                    ))}
                </div>
            </div>
        
        </>
    )
}