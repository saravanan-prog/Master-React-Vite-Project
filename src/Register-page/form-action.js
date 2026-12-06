
export const initialValue = {
    canidateName: "",
    candidateAge:"",
    canididatePassword:"",
    address:"",
    country:"",
    gender:""
}

export const handleSubmit = async (formValue,{ resetForm }) => {
   
    console.log("Form Submitted====>",formValue)

    setTimeout(()=>{
        resetForm()
    },6000)
    
}