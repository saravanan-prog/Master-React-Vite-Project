import { useContext } from "react"
import { DashbordContext } from "../../context-store/Dashboard.context"


export default function WalletBalance() {

    const data = useContext(DashbordContext)

    console.log("data===>",data)

    return(
        <>
            <div className="container">
                <h3>Wallet Balance</h3>
            </div>
        
        </>
    )
}