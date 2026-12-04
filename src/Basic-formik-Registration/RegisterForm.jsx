import { Form,Field,ErrorMessage } from "formik"

export default function RegisterForm( {isSubmitting} ){
    
    return(
        <>
            <div className="container">
                <Form>
                    <div>
                        <label htmlFor="candidateName" className="form-label">Candidate Name</label>
                        <Field 
                            type = "text"
                            id   = "candidateName"
                            className = "form-control"
                            name = "candidateName"
                        />
                        <ErrorMessage 
                            name = "candidateName"
                            className= "text-danger h6"
                            component= "div"
                        />

                    </div>
                     <div>
                        <label htmlFor="candidateEmail" className="form-label">Candidate Email</label>
                        <Field 
                            type = "email"
                            id   = "candidateEmail"
                            className = "form-control"
                            name = "candidateEmail"
                        />
                        <ErrorMessage 
                            name = "candidateEmail"
                            className= "text-danger h6"
                            component= "div"
                        />
                    </div>
                    <div>
                        <label htmlFor="canidatePassword" className="form-label">Candidate Password</label>
                        <Field 
                            type = "password"
                            id   = "canidatePassword"
                            className = "form-control"
                            name = "canidatePassword"
                        />
                        <ErrorMessage 
                            name = "canidatePassword"
                            className= "text-danger h6"
                            component= "div"
                        />
                    </div>
                    <div>
                        <label htmlFor="customerAddress" className="form-label">Candidate Address</label>
                        <Field 
                            as = "textarea"
                            id   = "customerAddress"
                            className = "form-control"
                            name = "customerAddress"
                        />
                        <ErrorMessage 
                            name = "customerAddress"
                            className= "text-danger h6"
                            component= "div"
                        />
                    </div>
                    <div>
                        <label htmlFor="customerCountry" className="form-label">Candidate Country</label>
                        <Field 
                            as = "select"
                            id   = "customerCountry"
                            className = "form-control"
                            name = "customerCountry"
                        >
                            <option value=""> please choose your country</option>
                            <option value="india">India</option>
                            <option value="china">China</option>
                            <option value="saudi">Saudi</option>
                        </Field>
                        <ErrorMessage 
                            name = "customerCountry"
                            className= "text-danger h6"
                            component= "div"
                        />
                    </div>
                    <div className="mt-3">
                        <button 
                            type="submit"
                            disabled={isSubmitting}
                        >
                          {isSubmitting ? "Submitting..." : "Register"}
                          
                        </button>
                    </div>
                </Form>
            </div>
        </> 
    )
}