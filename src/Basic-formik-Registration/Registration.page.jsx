import { Formik } from "formik"
import RegisterForm from "./RegisterForm"


export default function RegistrationPage() {

    return (
        <>
            <div className="container">
                <div className="text-center text-primary fs-3">Registration Form</div>
            </div>
            <div>
                <Formik
                    initialValues={{
                        candidateName: "",
                        candidateEmail: "",
                        canidatePassword: "",
                        customerAddress: "",
                        customerCountry: ""
                    }}
                    onSubmit={async (formValue, { resetForm }) => {
                        try {
                            await new Promise((resolve) => setTimeout(resolve, 5000))
                            console.log("form values====>", formValue)
                            resetForm()
                        }
                        catch (error) {
                            console.error(error)
                        }
                    }}
                >

                    {({ isSubmitting }) => (
                        <RegisterForm isSubmitting= {isSubmitting} />
                    )}

                </Formik>
            </div>
        </>
    )
}
