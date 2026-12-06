import { Formik, Form, Field } from "formik"
import RegisterForm from "./Register.form"
import { initialValue, handleSubmit } from "./form-action"

export default function RegisterPage() {


    return (
        <>

            <div className="container">
                <div className="h3 text-primary text-center"> Registration Form </div>
                <div>
                    <Formik
                        initialValues={initialValue}
                        onSubmit={handleSubmit}
                    >
                       {({isSubmitting})=>(
                            <RegisterForm isSubmitting = {isSubmitting} />
                        )}
                    </Formik>
                </div>
            </div>
        </>
    )
}