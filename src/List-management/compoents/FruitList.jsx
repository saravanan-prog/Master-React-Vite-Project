import { useState } from "react"
import UpdateFromList from "./UpdateFormList"
import ListItem from "./ListItem"

export default function FruitList(
    {
        fruits,
        setFruits,
        
    }
) {
    const [edit, setEdit] = useState(false)

    return (
        <>
            {!edit ?
                (
                    <ListItem 
                        fruits = {fruits}
                        setEdit = {setEdit}
                        setFruits = {setFruits}
                    
                    />
                )
                :
                (
                    <UpdateFromList
                        fruits={fruits}
                        setFruits={setFruits}
                        setEdit={setEdit}
                    />
                )}

        </>
    )
}