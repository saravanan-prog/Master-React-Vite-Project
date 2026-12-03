
export const initialValue = {
    canidateName: "",
    candidateAge:"",
    canididatePassword:"",
    address:"",
    country:"",
    gender:""
}

export const handleSubmit = async (value,{ resetForm }) => {
    await Promise.resolve( setTimeout(()=> {},5000))
    console.log("Form Submitted====>",value)
    resetForm()
}