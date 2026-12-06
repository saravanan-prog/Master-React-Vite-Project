import { Field } from "formik"
import FieldSelectBox from "./FormSelectBox"
import FieldCheckbox from "./FieldCheckbox"

export default function FieldInput(
    {
        fields: {
            fieldClassName,
            fieldID,
            fieldLabel,
            fieldPlaceholder,
            fieldType,
            fieldVisible,
            fieldname,
            fieldOption,
            fildChildren,
            fieldManditory,
            fieldValue
            
        },
        isSubmitting
    }
) {
    return (
        <>
            {fieldVisible && (
                <div>
                    <label
                        className="form-label"
                        htmlFor={fieldID}
                    >
                       <span> {fieldLabel} </span>
                       <span className="ms-1 text-danger"> {fieldManditory && ("*")} </span>
                    </label>

                    {fieldType != "select" ? (
                        <div>
                            {fieldType === "radio" || fieldType === "checkbox" ?
                                (
                                   <FieldCheckbox 
                                      fildChildren = {fildChildren}
                                      fieldID = {fieldID}
                                      fieldType = {fieldType}
                                      fieldname = {fieldname}
                                      fieldClassName = {fieldClassName}
                                   
                                   />

                                )
                                
                                :
                                <Field
                                    id={fieldID}
                                    type={(fieldType != "textarea") && fieldType}
                                    as={(fieldType === "textarea") && fieldType}
                                    name={fieldname}
                                    className={fieldClassName}
                                    placeholder={fieldPlaceholder}
                                    
                                />
                            }


                        </div>
                    ) : (
                        <FieldSelectBox
                            fieldId={fieldID}
                            fieldType={fieldType}
                            fieldName={fieldname}
                            fieldClassname={fieldClassName}
                            fieldOption={fieldOption}
                        />
                    )}
                </div>
            )
            }
        </>
    )
}