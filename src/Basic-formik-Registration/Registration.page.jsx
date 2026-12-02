import { Formik } from "formik"
import RegisterForm from "./RegisterForm"


export default function RegistrationPage(){

    return(
        <>
            <div className="container">
                <div className="text-center text-primary fs-3">Registration Form</div>
            </div>
            <div>
                <Formik 
                    initialValues={{
                        candidateName: "",
                        candidateEmail : "",
                        canidatePassword : "",
                        customerAddress:"",
                        customerCountry:""
                    }}
                    onSubmit={(formValue,{resetForm})=>{
                        console.log("form values====>",formValue)
                        resetForm()
                    }}
                >
                    <RegisterForm />
                </Formik>
            </div>
        </>
    )
}