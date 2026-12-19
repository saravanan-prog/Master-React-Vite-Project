import { createContext,  useState} from "react"

export  const aboutContextData = createContext()

export default function AboutContext({children}){

    const [companyDetails,setCompanyDetails] = useState(
        {
            "company-name" : "Sara Entriprised ltd",
            "company-status": "active",
            "company-ceo" : "Saravanan D"
        }
    )
    
    const [component1state,setComponent1State] = useState(null)


    return(
        <div>
            <aboutContextData.Provider value = {
                { 
                    "company":companyDetails,
                    "component1state":component1state,
                    "comp1Setterfn":setComponent1State
                
                }
            }>
                {children}
            </aboutContextData.Provider>
        </div>
    )
}