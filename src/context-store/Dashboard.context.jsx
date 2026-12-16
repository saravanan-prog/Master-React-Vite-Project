import {  createContext } from "react";

export const DashbordContext =  createContext()

export default function DashbordContextPage({children}) {
   
    
    const totalCustomer  = 50
    const WalletBalanace = 600

    return(
        <DashbordContext.Provider 
            value={
                {"totalCustomer" :totalCustomer,"WalletBalanace":WalletBalanace }
            }
        >
            {children}
        </DashbordContext.Provider>
    )   
}