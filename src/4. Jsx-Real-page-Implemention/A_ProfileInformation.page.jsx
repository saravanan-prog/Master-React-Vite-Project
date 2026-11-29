import { useState } from "react"

import actoryVijayImage from '../assets/actor-images/actory-vijay.jpg'
import noProfileImage from '../assets/actor-images/blankProfile.jpg'
import ShowProfile from "./components/ShowProfile"
import ProfileForm from "./components/ProfileForm"


export default function A_ProfileInformation() {

    const [formData, setFormData] = useState({})

    const [edit, setEdit] = useState(true)

    const handleChange = (e) => {
        e.preventDefault()
        const fieldName = e.target.name
        const fieldValue = e.target.value
        setFormData( {...formData, [fieldName] :fieldValue})

    }
    
    const handleSubmit = (e) => {
        e.preventDefault()
        setEdit(false)
    }

    return (
        <>
            <div className="conatainer">
                <div className="h3 text-center text-primary">Personal Information </div>
                <div>

                    {!edit ?
                        (
                            <>
                                <ShowProfile
                                    candidatename={formData.candidatename}
                                    candidateAge={formData.candidateAge}
                                    setEdit={setEdit}
                                />
                            </>
                        )
                        :
                        (
                            <>

                                <ProfileForm
                                    formData = {formData}
                                    handleChange = {handleChange}
                                    handleSubmit={handleSubmit}
                                />
                            </>
                        )

                    }

                </div>

            </div>

        </>
    )
}