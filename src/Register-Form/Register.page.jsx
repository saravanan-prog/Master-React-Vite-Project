import { Formik,Form,Field } from "formik"
import RegisterForm from "./RegisterForm"
import { initialValue,handleSubmit,validationSchema } from "./form-action"

export default function RegisterPage() {


    return (
        <>

            <div className="container">
                <div className="h3 text-primary text-center"> Registration Form </div>
                <div>
                    <Formik
                        initialValues={initialValue}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        <RegisterForm />
                    </Formik>
                </div>
            </div>
        </>
    )
}