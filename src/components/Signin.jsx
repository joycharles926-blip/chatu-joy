import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


const Signin = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate ()    

    // function to post data to the database
    const submit = async (e) => {
        // prevent the default behaviour of the form reloading
        e.preventDefault()
        // uploading the loading message
        setLoading("Please wait as we log you in")
        // uploading data into the database
        try {
            // storing/adding user inputs to the variable data
            const data = new FormData()
            data.append("email", email)
            data.append("password", password)


            // connecting to the backend
            const response = await axios.post("http://joychatu.alwaysdata.net/api/signin", data)
            // updating loading message to empty
            setLoading("")
            // checking if a user exists
            if (response.data.user) {
                // adding the user in the browser local storage
                localStorage.setItem("user", JSON.stringify(response.data.user))
                // redirecting the user to the landing page
                navigate("/")

            }
            else {
                // when the user inputs wron email or password
                setError(response.data.Message)
            }
        }


        catch (error) {
        // making loading empty
        setLoading("")
        // updating the error message
        setError(error.response.data.message)
    }

}
return (
    < div className='row mt-4 justify-content-center'>
        <div className='col-md-6 card shadow p-4'>
            <b><h2>Sign In</h2></b>
            <form onSubmit={submit}>
                {loading}
                {error}
                <input type="email" placeholder='Enter your email' className='form-control bg-primary ' value={email} onChange={(e) => setEmail(e.target.value)} required /><br />
                <input type="password" placeholder='Enter your password' className='form-control bg-primary' value={password} onChange={(e) => setPassword(e.target.value)} required /><br />
                <button type='submit' className='btn btn-primary w-100'>Sign In</button><br />
                <p>Don't have an account? <Link to="/Signup">Sign Up</Link></p>
            </form>
        </div>
    </div>
)
}
export default Signin