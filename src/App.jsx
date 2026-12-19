import { useEffect, useState } from "react"
import { useAddition } from "./hooks/useAddition"
import { useAppSettings } from "./hooks/useAppSettings"
import { useLanguage } from "./hooks/useLanguage"

export default function App(){

    const result = useAddition(10,5)
    const {lang,mode} = useAppSettings()
    const content = useLanguage()

    const theme = (mode === "dark") ? "bg-dark text-white" : "bg-white text-dark"

    useEffect(()=>{
          console.log("Content====>",content)  
    },[])
    

    return (
        <>  
            <div className="h3 text-center"> {content.page} </div>
            <div className = {theme} >
                <span>{content.additionresult_lbl}</span>
                <span>{result}</span> 
            </div>
        </>
    )
}