import { createContext, useEffect, useState} from "react"

export  const aboutContextData = createContext()

export default function AboutContext({children}){

    const [companyDetails,setCompanyDetails] = useState(
        {
            "company-name" : "Sara Entriprised ltd",
            "company-status": "active",
            "company-ceo" : "Saravanan D"
        }
    )
    


    return(
        <div>
            <aboutContextData.Provider value = {
                { 
                    "company":companyDetails,
                
                }
            }>
                {children}
            </aboutContextData.Provider>
        </div>
    )
}