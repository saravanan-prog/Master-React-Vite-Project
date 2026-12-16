import { createContext, useEffect, useState } from "react"

export const Context = createContext()

export default function CustomerPageContext({children})  {

    const [customers,setCustomers] = useState({})

    useEffect(()=>{
        fetch("https://fakestoreapi.com/users")
        .then(response => response.json())
        .then(data => {
            setCustomers(data)
        })
    },[])

    return(
        <div>
            <Context.Provider
                value = {{"customers":customers}}
            
            >
                {children}
            </Context.Provider>
        </div>
    )
}