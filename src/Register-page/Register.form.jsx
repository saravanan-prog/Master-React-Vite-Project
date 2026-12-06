import { Form,Field } from "formik"
import formField from '../assets/form-json/RegisterForm.json'
import FieldInput from "../componets/FieldInput"

export default function RegisterForm({isSubmitting}){

    return (
        <>
            <div className="container">
                <Form>
                    {formField.map((fields,key) => {
                        return (
                            <div key = {key}>
                                <FieldInput fields = {fields}  isSubmitting = {isSubmitting}/>
                            </div>
                        )
                    })}  
                </Form>
            </div>
        </>
    )
}