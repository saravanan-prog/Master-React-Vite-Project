import { useContext, useEffect } from "react";
import AboutComponent2 from "./About.component2";
import { aboutContextData } from "../../context-store/About.context";

export default function AboutComponent1(){

    const {comp1Setterfn} = useContext(aboutContextData)

    useEffect(()=>{
        comp1Setterfn("Saravanan is compnent1 developer")
    },[])

    return(
        <>
            <div className="container">
                <p>Component 1</p>
                <AboutComponent2 />
            </div>
        
        </>
    )
}