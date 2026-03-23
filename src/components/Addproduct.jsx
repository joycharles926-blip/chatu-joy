import React, { useState } from 'react'
import { data, Link } from 'react-router-dom'
import axios from 'axios'


const Addproduct = () => {
  const [productname, setProductName] = useState("")
  const [description, setDescription] = useState("")
  const [cost, setCost] = useState("")
  const [productphoto, setProductPhoto] = useState("")
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  // function to post data to the database
  const submit = async (e) => {
    // preventing default reloading bshaviour 
    e.preventDefault()
    // updating the loading message
    setLoading("Please wait as we upload the product")
    // posting the user inputs to the database
    try {
      // storing user inputs into data variable
      const data = new FormData()
      data.append("product_name", productname)
      data.append("product_description", description)
      data.append("product_cost", cost)
      data.append("product_photo", productphoto)
      // posting data to database using backend API
      const response = await axios.post("http://joychatu.alwaysdata.net/api/add_product", data)
      // set loading to be empty
      setLoading("")
      // updating the success message
      setSuccess(response.data.Success)
      // clearing the inputs
      setProductName("")
      setDescription("")
      setCost("")
      setProductPhoto("")
      setLoading("")
      setError("")
    } catch (error) {
      // Updating the loading message to empty
      setLoading("")
      // updating the error message
      setError(error.message)

    }
  }
  return (
    <div className='row mt-4 justify-content-center'>
      <h1>Add product</h1>
      <div className='col-md-6 card shadow p-4'>
        <form onSubmit={submit}>
          {loading}
          {success}
          {error}
          <label htmlFor="" className='text-primary'>Product Name</label><br />
          <input type="text" placeholder='' className='form-control' value={productname} onChange={(e) => setProductName(e.target.value)} />
          <br />
          <label htmlFor="" className='text-primary'>Description</label><br />
          <textarea name="" id="" placeholder='' className='form-control' value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
          <br />
          <label htmlFor="" className='text-primary'>Cost (Ksh)</label><br />
          <input type="number" placeholder='' className='form-control' value={cost} onChange={(e) => setCost(e.target.value)} />
          <br />
          <label htmlFor="" className='text-primary'>Product Photo</label><br />
          <input type="file" className='form-control' accept='image/*' onChange={(e) => setProductPhoto(e.target.files[0])} />
          <button type='submit' className='btn btn-primary w-100'>Add Product</button>
        </form>
      </div>
    </div>
  )
}

export default Addproduct