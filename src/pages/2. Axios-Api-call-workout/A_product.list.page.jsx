import { useState, useEffect } from "react"
import { axiosGetApicall } from "../../services/axios.api.service"

export default function A_ProductList() {

    const [productsList, setProductsList] = useState([])
    const controller = new AbortController()

    useEffect(() => {
        getProduct()

        return(()=>{
            controller.abort()
        })

    }, [])

    const getProduct = async () => {

        try{
            const products = await axiosGetApicall("products", controller.signal)
            setProductsList(products)
        }
        catch(error){
            console.error(error)
        }

    }

    return (
        <>
            <div className="container">
                <div className="h4 text-primary text-center"> INITIAL PHASE PRODUCT LIST </div>
                <div className="products">
                    {JSON.stringify(productsList)}
                </div>
            </div>
        </>
    )
}