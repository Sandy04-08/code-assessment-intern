export default function Services() {

  const services = [
    {
      title:"UI/UX Design",
      desc:"Creating intuitive user experiences."
    },
    {
      title:"Web Development",
      desc:"Modern scalable web applications."
    },
    {
      title:"Brand Strategy",
      desc:"Powerful visual identity systems."
    },
    {
      title:"Digital Marketing",
      desc:"Driving measurable business growth."
    }
  ]

  return (

    <section className="bg-slate-950 text-white py-24 px-8">

      <h2 className="text-center text-5xl font-bold mb-16">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {services.map((item,index)=>(

          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20 hover:scale-105 transition duration-300"
          >

            <h3 className="text-2xl font-bold mb-4">
              {item.title}
            </h3>

            <p className="text-gray-300">
              {item.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  )
}