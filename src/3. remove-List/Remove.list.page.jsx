import { useState } from "react";

export default function RemoveListPage() {

    const [fruitList, setFruitList] = useState(["apple", "orange", "grapes", "pineapple"])

    const handleDelete = (currentFruitkey) => {

        const newFruitlist = fruitList.filter((value,index) => index != currentFruitkey)
        setFruitList(newFruitlist)
    }

    return (
        <>
            <div className="container mt-3">
                <div className="h1 text-center text-secondary"> 
                    Fruit List 
                </div>
                <div>
                    { fruitList.length > 0 ? ( 
                        fruitList.map((fruit,key)=> (
                            <div key = {key} >
                              <span> {fruit} </span>
                              <span className="ms-3">
                                <button className="btn"
                                    onClick = {()=> handleDelete(key)}
                                >X</button>
                              </span>
                            </div>
                        ))
                        
                    ) 
                    :(
                        <div className="mt-5 h6  text-danger"> Currently Fruits is not available </div>
                    )}
                </div>

                
            </div>
        </>
    )
}