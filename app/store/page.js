import Navbar from '../../components/Navbar'
import ProductGrid from '../../components/ProductGrid'

export default function Store() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto py-20 px-4">
        <h1 className="text-5xl font-orbitron text-center text-secondary mb-4">Choose Your Program</h1>
        <p className="text-xl text-center text-gray-300 max-w-2xl mx-auto mb-8">
          Select the e-book PDF that matches your fitness level or goal.
        </p>
        <ProductGrid />
      </div>
    </>
  )
}