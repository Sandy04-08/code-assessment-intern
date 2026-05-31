export default function Portfolio() {

  const projects = [
    {
      title: "Creative Dashboard",
      image: "https://picsum.photos/id/1015/600/400"
    },
    {
      title: "E-Commerce Website",
      image: "https://picsum.photos/id/1025/600/400"
    },
    {
      title: "Brand Identity",
      image: "https://picsum.photos/id/1040/600/400"
    }
  ]

  return (

    <section
  id="portfolio"
  className="bg-slate-900 py-24 px-8"
>

      <h2 className="text-center text-white text-5xl font-bold mb-16">
        Portfolio
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {projects.map((project,index)=>(

          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300"
          >

            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-slate-900">
                {project.title}
              </h3>

              <p className="text-gray-600 mt-3">
                Modern digital design project showcasing creativity and user experience.
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>

  )
}