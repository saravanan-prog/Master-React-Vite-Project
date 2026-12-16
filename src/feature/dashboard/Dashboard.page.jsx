import TopcustomerList from "./Topcustomer.list";
import DashbordContextPage from "../../context-store/Dashboard.context";

export default function DashboardPage() {


    return(
        <>
            <div className="container">
                <h3>Dashboard</h3>
            </div>
            <div>
                <DashbordContextPage>
                    <TopcustomerList />
                </DashbordContextPage>
                
            </div>
        </>
    )
}