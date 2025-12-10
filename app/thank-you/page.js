'use client'
import { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'

export default function ThankYou() {
  const [downloadUrl, setDownloadUrl] = useState('')

  useEffect(() => {
    const url = sessionStorage.getItem('downloadUrl')
    setDownloadUrl(url)
  }, [])

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-20 px-4 text-center">
        <h1 className="text-4xl font-orbitron text-secondary mb-4">Payment Successful!</h1>
        <p className="text-xl text-gray-300 mb-8">Your e-book is ready to download.</p>
        {downloadUrl && (
          <a 
            href={downloadUrl} 
            className="btn-primary inline-block"
            download
          >
            Download PDF
          </a>
        )}
        <p className="text-gray-500 mt-4">We recommend saving your PDF to your device for easy access.</p>
      </div>
    </>
  )
}