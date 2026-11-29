import { useState } from "react";
import AddForm from "./AddForm";

export default function B_AddNewFruitList(){

    const [fruitList,setFruitList] = useState(["apple","orange","grapes","pineapple"])
    const [newFruit,setNewFruit] = useState(null)
    const [fruitError,setFruitError] = useState(false)



    const handleChange = (e) => {
        const fruit = e.target.value
        setFruitError(false)
        setNewFruit(fruit)
    }
   
    const handleSubmit = (e) => {
        e.preventDefault()
        const fruitAvailabilty = fruitList.some( fruit  => fruit === newFruit )
        if(fruitAvailabilty){
            setFruitError(true)
        }
        else{
            setFruitError(false)
            setFruitList([...fruitList,newFruit])
            setNewFruit(null)
        }
    }

    return(
        <>
            <div className="container mt-3">
                <div className="h1 text-center text-info"> Fruit List </div>
                <div>
                    {fruitList.map((fruit,key)=>
                        (
                            <div className="mt-1" key={key}>
                                <div className="fs-4">{fruit}</div>
                            </div>
                        )
                    )}
                </div>

                <div className="container mt-5">
                    <AddForm 
                        newFruit = {newFruit}
                        fruitError = {fruitError}
                        handleChange = {handleChange}
                        handleSubmit = {handleSubmit}
                    />
                </div>
            </div>
        </>
    )
}
