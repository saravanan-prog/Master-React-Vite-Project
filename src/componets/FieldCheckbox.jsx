import { Field } from "formik"

export default function FieldCheckbox(
    {
        fildChildren,
        fieldID,
        fieldType,
        fieldname,
        fieldClassName
    }
) {
    return (
        <>

            {fildChildren.map((value, key) => {
                return (
                    <div key={key} className="form-check form-check-inline">
                        <Field
                            id={fieldID}
                            type={fieldType}
                            name={fieldname}
                            className={fieldClassName}
                            value={value?.checkboxValue}
                        />
                        <label htmlFor={fieldID}> {value?.checkboxLabel}</label>
                    </div>
                )
            })}

        </>
    )
}