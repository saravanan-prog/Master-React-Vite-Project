import { useState } from "react"

export default function LoginForm( {setLoginStatus} ) {

    const [formData,setFormData] = useState({})
    const [loginError,setLoginError] = useState(false)


    const handleChange = (e) => {
        const fieldname = e.target.name
        const fieldValue = e.target.value
        setFormData({...formData,[fieldname]:fieldValue})

    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if( (formData?.username.trim() === "saravanan@gmail.com") &&
            (formData?.password.trim() === "Test@123")
        ){
            setLoginStatus(true)
        }
        else{
            setLoginError(true)
        }
    }


    return (
        <>
            <div className="container">
                <div className="mt-3 h3">Login Form</div>
                <div>
                    <form onSubmit = {handleSubmit}>
                        <div className="bg-danger text-white text-center">
                            {loginError && (<li> Login Failed - please correct username and password!!! </li>) }
                        </div>
                        <div>
                            <label htmlFor="username" className="form-label">Enter User name</label>
                            <input 
                                type="text" 
                                name="username" 
                                id="username" 
                                className="form-control"
                                onChange = {handleChange} 
                            />
                        </div>

                        <div>
                            <label htmlFor="username" className="form-label">Enterliassword</label>
                            <input 
                                type="password" 
                                name="password" 
                                id="password" 
                                className="form-control" 
                                onChange = {handleChange} 
                            />
                        </div>
                        <div>
                            <button type="submit" className="mt-3 btn btn-primary">Login</button>
                        </div>

                    </form>
                </div>
            </div>


        </>
    )
}