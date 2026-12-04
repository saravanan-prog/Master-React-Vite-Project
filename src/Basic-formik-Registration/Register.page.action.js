
import * as Yup from 'yup'

export const formInitalvalues = {
    candidateName: "",
    candidateEmail: "",
    canidatePassword: "",
    customerAddress: "",
    customerCountry: ""
}

export const validationSchema = Yup.object(
    {
        candidateName  : Yup.string()
                        .required("Candidate name  is maniditory"),

        candidateEmail : Yup.string()
                        .required("Canididate Email is maniditory")
                        .email("Please provide Email Format @ and domain name")
                        .matches( /^[^\s@]+@[^\s@]+\.[^\s@]+$/,"Pattern is mismattched")
                        ,

        canidatePassword : Yup.string()
                        .required("Canididate Password is maniditory")
                        .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/,
        "Password must contain uppercase, lowercase, number, special character and minimum 8 characters"
    )
                        ,

        customerAddress : Yup.string()
                        .required("Canididate Address is maniditory"),

        customerCountry : Yup.string()
                        .required("Canididate country is maniditory"),
                        

    }
)


export const handleSubmit = async (values,{resetForm}) => {

    console.log("Form values====>",values)
    resetForm()

}