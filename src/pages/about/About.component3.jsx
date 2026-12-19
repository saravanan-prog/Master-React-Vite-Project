import { useContext } from 'react'
import { aboutContextData } from '../../context-store/About.context'

export default function AboutComponent3(){

    const data = useContext(aboutContextData)

    console.log("data=====>",data)

    return(
        <>
            <div className="container">
                <p>Component 3</p>
            </div>
        
        </>
    )
}