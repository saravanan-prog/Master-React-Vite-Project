import { useNavigate } from "react-router-dom"
export default function TransactionPage(){
    
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return(
        <>
            <div className="container">
                <h1>Transaction Page</h1>
                <button onClick = {handleLogout}> Logout</button>
            </div>
        
        </>
    )
}