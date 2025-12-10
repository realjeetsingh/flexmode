export default function Features() {
  const features = [
    { icon: '🏋️', title: 'Science-Based Training', desc: 'Programs follow proper progression, RPE, volume, and recovery.' },
    { icon: '📚', title: 'Clear PDF Guides', desc: 'Easy-to-follow layouts, weekly plans, and home/gym versions.' },
    { icon: '🥗', title: 'Nutrition Included', desc: 'Calorie targets, macros, templates, sample meals, and grocery list.' }
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-orbitron text-center text-secondary mb-12">Why FlexMode Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="text-center p-8 bg-gray-900 rounded-xl">
              <span className="text-6xl mb-4 block">{f.icon}</span>
              <h3 className="text-2xl font-semibold mb-4">{f.title}</h3>
              <p className="text-gray-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}