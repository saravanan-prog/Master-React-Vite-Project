import { useEffect } from "react"
import { useSelector,useDispatch } from "react-redux"
import { productListThunk,customerListThunk } from "./dashboard.thunk"


export default function DashboardPage(){

    const { loading,error,products,customers } = useSelector(state => state?.dashboard)
    const dispatch  = useDispatch()

    useEffect(()=>{
        dispatch(productListThunk())
        dispatch(customerListThunk())
    },[])

    console.log("error===>",error)
    
  
    return(
        <>
            <div className="container">
                <h1 className="text-center text-primary">Dashboard</h1>
                <div>
                    {loading && ( <h3> product Loading...</h3>)}
                </div>
                
                <div>
                    {products && products.length >=1 && (JSON.stringify(products)) }
                </div>


                <h2> Customers</h2>

                <div>
                    {loading && ( <h3> customer Loading...</h3>)}
                </div>

                <div>
                    {error && (<p className="text-danger"> {error} </p>)}
                </div>
                
                <div>
                    {customers && customers.length >=1 && (JSON.stringify(customers)) }
                </div>
            </div>
        
        </>
    )
}
