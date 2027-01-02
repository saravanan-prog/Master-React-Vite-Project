
import { useSelector } from "react-redux"

export default function Counter(){

    const storeData = useSelector(state => state)
    const count = storeData?.counter?.count

    return(
        <>
            <div className="container mt-3">
               <div className="h4 text-center text-primary">Counter Details</div>
                <div className="mt-5">

                    <h3>Current Counter Value: {count} </h3>

                    <p>
                        The counter value is maintained in the Redux store.
                        You can update this value from the Home Page using
                        Increment, Decrement, and Reset actions.
                    </p>

    
                    </div>
            </div>
        </>
    )
}