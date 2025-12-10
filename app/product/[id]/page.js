'use client'
import { useEffect, useState } from 'react'
import Navbar from '../../../components/Navbar'
import { products } from '../../../lib/products'

export default function ProductDetail({ params }) {
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const found = products.find(p => p.id === params.id)
    setProduct(found)
  }, [params.id])

  if (!product) return <div>Loading...</div>

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-20 px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img src={product.cover_image} alt={product.name} className="w-full h-96 object-cover rounded-xl" />
          <div>
            <span className="bg-secondary text-black px-4 py-2 rounded-full text-sm font-bold">{product.level}</span>
            <h1 className="text-4xl font-orbitron mt-4">{product.name}</h1>
            <p className="text-gray-300 mt-4">{product.short_description}</p>
            <div className="text-3xl font-bold text-secondary mt-6">₹{product.price}</div>
            <button 
              onClick={() => {
                sessionStorage.setItem('cartItem', JSON.stringify(product))
                window.location.href = '/checkout'
              }}
              className="btn-primary w-full mt-6"
            >
              Buy Now
            </button>
          </div>
        </div>
        <div className="mt-12">
          <h2 className="text-3xl font-orbitron text-secondary mb-6">What You&apos;ll Learn</h2>
          <ul className="space-y-2 text-gray-300">
            {product.features.map((feature, i) => (
              <li key={i} className="flex items-center">
                <span className="text-secondary mr-3">•</span> {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}