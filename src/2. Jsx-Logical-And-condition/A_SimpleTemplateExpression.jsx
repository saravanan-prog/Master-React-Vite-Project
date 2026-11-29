import { useState } from "react"

export default function A_SimpleTemplateExpression() {

    const [fruits,setFruits] = useState(true)
    const [Vegetables,setVegtables] = useState(true)
    const [grocery,setGrocery] = useState(true)

    

    return (
        <>
            <div className="container mt-5">
                <div className="h1 text-center text-secondary"> Mini Dmart  </div>
               
                    {(fruits && (fruits === true)) && (
                         <div className="mt-3">
                            <div className="fs-4">Fruits:</div>
                            <ul>
                                <li>Apple</li>
                                <li>Orange</li>
                                <li>Grapes</li>
                                <li>Pine Apple</li>
                                <li>lichi</li>
                            </ul>
                        </div>
                    )}
                
                

                
                    {Vegetables && (Vegetables === true) && (
                        <div className="mt-3">
                        <div className="fs-4">Vegetables:</div>
                        <ul>
                            
                            <li>Onion</li>
                            <li>Potatoo</li>
                            <li>Birngal</li>
                            <li>Cabage</li>
                            <li>Mirchi</li>
                        </ul>
                         </div>
                    )}
                   
               

                
                    {grocery && (grocery === true) && (
                        <div className="mt-3">
                    <div className="fs-4">Groceries:</div>
                        <ul>
                            <li>Milk</li>
                            <li>SunFlower oil</li>
                            <li>Rice</li>
                            <li>Wheat Flour</li>
                            <li>Sambar masala</li>
                        </ul>
                        </div>
                    )}
                    
                
               
            </div>
        </>
    )
}