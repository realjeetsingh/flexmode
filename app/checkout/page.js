'use client'
import { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import { loadScript } from '../../lib/razorpay'

export default function Checkout() {
  const [item, setItem] = useState(null)

  useEffect(() => {
    const cartItem = sessionStorage.getItem('cartItem')
    if (cartItem) setItem(JSON.parse(cartItem))
  }, [])

  const handlePayment = async () => {
    if (!item) return
    const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js')
    if (!res) return alert('Razorpay SDK failed to load')

    const options = {
      key: 'rzp_test_YourKeyHere', // Replace with your real key
      amount: item.price * 100,
      currency: 'INR',
      name: 'FlexMode Training Systems',
      description: item.name,
      image: '/logo.png', // Add your logo
      handler: function (response) {
        sessionStorage.setItem('paymentId', response.razorpay_payment_id)
        sessionStorage.setItem('downloadUrl', item.pdf_url)
        window.location.href = '/thank-you'
      },
      theme: { color: '#D4AF37' }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  if (!item) return <div className="text-center py-20">No item in cart</div>

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-20 px-4 max-w-md">
        <h1 className="text-3xl font-orbitron text-center mb-8">Checkout</h1>
        <div className="bg-gray-900 p-6 rounded-xl">
          <img src={item.cover_image} alt={item.name} className="w-full h-48 object-cover rounded-lg mb-4" />
          <h2 className="text-2xl">{item.name}</h2>
          <div className="text-2xl font-bold text-secondary mt-2">₹{item.price}</div>
          <button onClick={handlePayment} className="btn-primary w-full mt-6">
            Pay Now
          </button>
        </div>
      </div>
    </>
  )
}