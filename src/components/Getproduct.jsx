import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Getproduct = () => {
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [products, setProducts] = useState([])
  const img_url = "http://joychatu.alwaysdata.net/static/images/"
  const navigate = useNavigate()

  // function to get products from the database
  const getproducts = async () => {
    // updating the loading message
    setLoading("Please wait, we are retrirving the products")

    // connecting axios to the flask end-point
    try {
      // fetching the products from the database
      const response = await axios.get("http://joychatu.alwaysdata.net/api/get_product_details")
      // updating loading empty
      setLoading("")
      setProducts(response.data)
      console.log(response)

    } catch (error) {
      // set loading to be empty
      setLoading("")
      setError(error.message)
    }
  }
  // useEffect hook
  // It renders a website only once
  useEffect(() => {
    getproducts()
  }, [])
  return (
    <div className='row'>
      <h2>Available products</h2>
      {loading}
      {error}

      {/* mapping all the products to a card */}
      {products.map((product) => (
        <div className='col-md-3 justify-content-center mb-4'>
          <div className='card shadow'>
            <img src={img_url + product.product_photo} alt="" className='product_img' />
            <div className=''>
              <b><h5 className='text-primary'>{product.product_name}</h5></b>
              <p>{product.product_description}</p>
              <b className='text-warning'>{product.product_cost}</b><br />
              <span className='babge bg-success'>15% off</span>
              <button className='btn btn-danger mt-2 w-100' onClick={() => navigate("/makepayment", { state: { product } })}>Purchase now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Getproduct