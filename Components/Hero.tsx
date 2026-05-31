export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-slate-950 via-purple-900 to-slate-950 text-white flex items-center justify-center px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            NovaCraft Studio
          </h1>

          <p className="text-lg text-gray-300 mb-8">
            We design beautiful digital products,
            powerful websites and memorable brands.
          </p>

          <div className="flex gap-4">

            <a
  href="#contact"
  className="bg-purple-600 px-7 py-4 rounded-xl hover:bg-purple-700 transition"
>
  Get Started
</a>

            <a
  href="#portfolio"
  className="border border-white px-7 py-4 rounded-xl hover:bg-white hover:text-black transition"
>
  View Work
</a>

          </div>

        </div>

        <div className="flex justify-center">

          <div className="w-[350px] h-[350px] bg-purple-600/30 rounded-full blur-3xl absolute"/>

          <img
            src="https://images.unsplash.com/photo-1558655146-9f40138edfeb"
            alt="agency"
            className="rounded-3xl shadow-2xl relative"
          />

        </div>

      </div>

    </section>
  )
}