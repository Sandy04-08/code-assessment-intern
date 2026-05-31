export default function Contact() {

  return (

    <section
  id="contact"
  className="bg-slate-950 text-white py-24 px-8"
>

      <div className="max-w-3xl mx-auto">

        <h2 className="text-center text-5xl font-bold mb-12">
          Contact Us
        </h2>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Name"
            className="w-full p-5 rounded-xl bg-slate-800"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-5 rounded-xl bg-slate-800"
          />

          <textarea
            placeholder="Message"
            rows={5}
            className="w-full p-5 rounded-xl bg-slate-800"
          />

          <button className="bg-purple-600 px-8 py-4 rounded-xl w-full hover:bg-purple-700 transition">
            Send Message
          </button>

        </form>

      </div>

    </section>

  )
}