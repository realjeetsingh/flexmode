'use client'
import { products } from '../lib/products'
import Link from 'next/link'

export default function ProductGrid() {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {products.map((product) => (
        <Link key={product.id} href={`/product/${product.id}`}>
          <div className="product-card cursor-pointer">
            <img src={product.cover_image} alt={product.name} className="w-full h-64 object-cover" />
            <div className="p-6">
              <span className="bg-secondary text-black px-3 py-1 rounded-full text-sm font-bold">{product.level}</span>
              <h3 className="text-xl font-semibold mt-2">{product.name}</h3>
              <p className="text-gray-400 mt-2">{product.short_description}</p>
              <div className="text-2xl font-bold text-secondary mt-4">₹{product.price}</div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}