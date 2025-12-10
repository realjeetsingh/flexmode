export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{backgroundImage: 'ur[](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&w=1600)'}}></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-7xl font-orbitron text-secondary mb-6 leading-tight">
          Structured Training Programs<br />for Every Level
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Beginner • Intermediate • Advanced & Nutrition Guides — designed with RPE progression, weekly structure, and simple execution.
        </p>
        <a href="/store" className="btn-primary text-lg">View All E-Books</a>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
    </section>
  )
}