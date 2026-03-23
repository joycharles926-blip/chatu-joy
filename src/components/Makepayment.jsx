import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'


const Makepayment = () => {
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const { product } = useLocation().state || {}
    const img_url = "http://joychatu.alwaysdata.net/static/images/"

    // function to make payment
    const submit = async (e) => {

        // preventing default reloading 
        e.preventDefault()

        // set loading message
        setMessage("Please wait...")

        // attaching user inputs to database
        const data = new FormData

        // appending data
        data.append("phone", phone)
        data.append("amount", product.product_cost)

        // connecting to the backend
        try {
            const response = await axios.post("http://joychatu.alwaysdata.net/api/mpesa_payment", data)
            setMessage("Please complete payment on your phone")
        } catch (error) {
            setError(error.message)
        }

    }
    return (
        <div>
            <h1>Makepayment-Lipa na Mpesa</h1>

            {/* Binding the product information to makepayment page */}
            <img src={img_url + product.product_photo} alt="" />
            <b><p className='text-danger '>Product Name : {product.product_name}</p></b>
            <p className='text-center'>Product Description : {product.product_description}</p>
            <p className='text-light bg-warning'>Product Cost : {product.product_cost}</p>
            <form onSubmit={submit}>
                {message}
                {error}
                <input type="tel" placeholder='Enter phone 254 7xxxx' className='bg-light' value={phone} onChange={(e) => setPhone(e.target.value)} /><br />
                <br />
                <button type='submit' className='btn btn-primary'>Pay Now</button>
            </form>
        </div>
    )
}

export default Makepayment