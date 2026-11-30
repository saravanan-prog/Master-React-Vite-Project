import { useState } from "react"

export default function AddFruitForm(
    {
        fruits,
        setFruits,
        
    }
) {

    const [newFruit, setNewFruit] = useState(null)
    const [error, setError] = useState(false)

    const handleChange = (e) => {
        setError(false)
        setNewFruit(e.target.value)
    }

    const handleSubmit = (e) => {

        e.preventDefault()

        const isAvailabilty = fruits.some(value => value == newFruit)
       
        if (!isAvailabilty) {
            setError(false)
            setFruits([...fruits, newFruit])
            setNewFruit(null)
        }
        else {
            setError(true)
        }

    }

    return (
        <>
            <div className="container mt-5">
                <div className="h5"> ADD New Fruit</div>
                <form onSubmit={handleSubmit}>
                    <div className="mt-3 bg-danger text-white text-center">
                        {error && ( newFruit +  " is Already Exist" ) }
                    </div>
                    <div className="mt-3">
                        <label htmlFor="" className="form-label">Enter New Fruit</label>
                        <input
                            type="text"
                            name="newFruit"
                            className="ms-2"
                            value = {newFruit || ""}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mt-2">
                        <button type="submit"> Add New Fruit </button>
                    </div>
                </form>
            </div>
        </>
    )
}