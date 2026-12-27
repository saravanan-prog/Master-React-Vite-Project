import { useDispatch,useSelector } from "react-redux"

export default function CustomerListPage(){

    const storeData = useSelector(state => state)


   
    return(
        <>
            <div className="container">
                <div className="h1 text-center text-primary">Customer List </div>
                
            </div>
        
        </>
    )
}