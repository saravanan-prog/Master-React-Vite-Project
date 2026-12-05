import { Formik } from "formik"
import RegisterForm from "./RegisterForm"
import { initialValues,validationSchema,handleSubmit } from "./registerForm.action"

export default function RegisterPage(){

    return(
        <>
            <div className="container">
                <Formik 
                    initialValues = {initialValues}
                    validationSchema= {validationSchema}
                    onSubmit      = {handleSubmit}
                >
                 {
                    ({isSubmitting}) => (
                       <RegisterForm isSubmitting = {isSubmitting} />
                    )
                 }

                </Formik>
            </div>
        </>
    )
}