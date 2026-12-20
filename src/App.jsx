import { useEffect, useState } from "react"
import { useAddition } from './hooks/useAddition'
import { useAppSettings } from "./hooks/useAppSettings"
import { useLanguage } from "./hooks/useLanguage"

export default function App(){

    const {mode} = useAppSettings()
    const content = useLanguage()
   

    return (
        <>  
            <div className={mode=="dark" ? "bg-dark text-white" :"bg-white text-dark"}>
                 <div className = "h3 text-center"> {content.page_lbl} </div>
                  <div>Mode : {mode}</div>
            </div>
        </>
    )
}