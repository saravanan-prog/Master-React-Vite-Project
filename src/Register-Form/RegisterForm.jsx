
import { Form, Field, ErrorMessage } from "formik"

export default function RegisterForm({isSubmitting}) {


    return (
        <>
            <Form>
                <div>
                    <label htmlFor="candidateName" className="form-label">Canididate Name</label>
                    <Field
                        type="text"
                        className="form-control"
                        id="candidateName"
                        name="candidateName"
                    />
                    <ErrorMessage 
                        name = "candidateName"
                        className="text-danger"
                        component= "div"
                    />
                </div>
                <div>
                    <label htmlFor="candidateEmail" className="form-label">Canididate Email</label>
                    <Field
                        type="text"
                        className="form-control"
                        id="candidateEmail"
                        name="candidateEmail"
                        
                    />
                    <ErrorMessage 
                        name = "candidateEmail"
                        className="text-danger"
                        component= "div"
                    />
                </div>
                <div>
                    <label htmlFor="candidatePassword" className="form-label">Canididate Password</label>
                    <Field
                        type="password"
                        className="form-control"
                        id="candidatePassword"
                        name="candidatePassword"
    
                    />
                     <ErrorMessage 
                        name = "candidatePassword"
                        className="text-danger"
                        component= "div"
                    />
                </div>
                <div className="mt-3">
                    <button
                        type="submit"
                        className="btn btn-secondary"
                        disabled = {isSubmitting}
                    >
                       {!isSubmitting ? "Register" : "Submitting..." }
                    </button>
                </div>
            </Form>
        </>
    )
}
