import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
    const { id } = useParams()
    const [product, setProduct] = useState({})

    useEffect(() => {
        let isCurrent = true

        const getProduct = async () => {
            try {
                const response = await axios.get(
                    `https://fakestoreapi.com/products/${id}`
                )
                if (isCurrent) {
                    setProduct(response.data)
                }
            } catch (error) {
                console.error('Failed to fetch product details:', error)
            }
        }

        getProduct()

        return () => {
            isCurrent = false
        }
    }, [id])

    return (
       <div>
        <h1>Product Details</h1>
        <div>
            <img src={product.image} alt={product.title}/>
            <h1>{product.title}</h1>
            <h2> ${product.price}</h2>
            <p>{product.description}</p>
        </div>

       </div>
            
    )
}

export default ProductDetails
