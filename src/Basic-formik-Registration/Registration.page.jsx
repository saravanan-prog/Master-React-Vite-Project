import { Formik } from "formik"
import RegisterForm from "./RegisterForm"
import { formInitalvalues,validationSchema,handleSubmit } from "./Register.page.action"

export default function RegistrationPage() {

    return (
        <>
            <div className="container">
                <div className="text-center text-primary fs-3">Registration Form</div>
            </div>
            <div>
                <Formik
                    initialValues={formInitalvalues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >

                    {({ isSubmitting }) => (
                        <RegisterForm isSubmitting={isSubmitting} />
                    )}

                </Formik>
            </div>
        </>
    )
}
