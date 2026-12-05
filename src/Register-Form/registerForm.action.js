
import * as Yup from 'yup'

export const initialValues = {
    candidateName: "",
    candidateEmail: "",
    candidatePassword:""
}

export const validationSchema = Yup.object(
    {
        candidateName : Yup.string()
            .required("Candidate Name is Required")
            .matches(/^[A-Za-z]+$/, "Only letters")
            ,
        candidateEmail : Yup.string()
            .required("Candidate Email Field is Required")
            .email("Please provide Email format @ domain name")
            .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Invalid Email format")
            ,
        candidatePassword : Yup.string()
            .required("Candidate Password Field is Required")
            .min(4,"Minimu 4 character Required")
            .max(8,"Maximu 8 character only"),

    }
)




export const handleSubmit = (formValues, { resetForm }) => {

    console.log("form values=====>", formValues)
    setTimeout(() => {
        resetForm()
    }, 2000)
}