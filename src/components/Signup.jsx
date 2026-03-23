import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"

const Signup = () => {
    // Adding the states for each input
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    // function to post data in the database
    const submit = async (e) => {
        // preventing default reloading behaviour of the form
        e.preventDefault()
        // updating the loading message
        setLoading("Please wait as we upload your data!")
        // posting user inputs to the database
        // we use the try and catch statements
        try {
            // storing user inputs into data variable
            const data = new FormData()
            data.append("username", username)
            data.append("email", email)
            data.append("password", password)
            data.append("phone", phone)

            // posting the data to the database using Backend API
            const response = await axios.post("http://joychatu.alwaysdata.net/api/signup", data)
            // updating loading message to empty
            setLoading("")
            // updating the success message
            setSuccess(response.data.Success)
            // clearing the inputs
            setUsername("")
            setEmail("")
            setPassword("")
            setPhone("")
        } catch (error) {
            // Updating the loading message to empty
            setLoading("")
            // updating the error message
            setError(error.message)
        }
    }
    return (
        <div className="row mt-4 justify-content-center">
            <div className="col-md-6 card shadow p-4">
                <b><h2>Sign Up</h2></b>
                <form onSubmit={submit}>
                    {loading}
                    {success}
                    {error}
                    <input type="text" placeholder="Enter your username" className="form-control bg-primary text-light" value={username} onChange={(e) => setUsername(e.target.value)} required /><br />

                    <input type="email" placeholder="Enter your email" className="form-control bg-primary text-light" value={email} onChange={(e) => setEmail(e.target.value)} required /> <br />

                    <input type="password" placeholder="Enter your password" className="form-control bg-primary text-light" value={password} onChange={(e) => setPassword(e.target.value)} required /><br />

                    <input type="tel" placeholder="Enter your phone number" className="form-control bg-primary text-light" value={phone} onChange={(e) => setPhone(e.target.value)} required /><br />

                    < button type="submit" className="btn btn-primary">
                        Sign Up
                    </button>
                    <p>Already have an account? <Link to="/Signin">Signin</Link></p>
                </form>
            </div>
        </div>
    )
}

export default Signup