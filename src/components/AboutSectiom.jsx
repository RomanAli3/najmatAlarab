import "../App.css"

const GOALS = [
  {
    icon: "fa-bullseye",
    title: "Our Mission",
    text: "To provide reliable, transparent, and customer-focused document clearing and consultancy services while maintaining professionalism and integrity.",
  },
  {
    icon: "fa-eye",
    title: "Our Vision",
    text: "To become a trusted private document clearing and business consultancy provider in the UAE by delivering professional support and efficient solutions to our customers.",
  },
]

function AboutSection() {
  return (
    <section id="About" className="scroll-mt-28 bg-white px-5 py-14">
      <div className="mx-auto max-w-7xl">
        <h2 className="poppins-extralight text-center text-2xl text-blue-900 md:text-3xl">About us</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-yellow-600"></div>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <img
            src="/about.jpg"
            alt="Professional document clearing services in Dubai"
            className="mx-auto w-full max-w-lg rounded-xl shadow-lg"
          />

          <div className="space-y-4 text-sm leading-relaxed text-slate-700 md:text-base">
            <p>
              Najmat Alarab Documents Clearing is a private document clearing and business consultancy
              company. We provide professional assistance with visa applications, immigration
              documentation, business documentation, and document clearing services across the UAE. Our
              goal is to simplify paperwork and provide clear guidance to individuals, families, and
              businesses throughout the application process.
            </p>
            <p>
              Our experienced team is committed to providing accurate guidance, transparent processes,
              and timely support for visa and document-related requirements. Whether you need visa
              application assistance, business documentation support, or help understanding required
              procedures, we provide professional assistance based on your requirements and eligibility.
            </p>
            <p className="rounded-md border-l-4 border-yellow-600 bg-yellow-50 p-3 text-sm">
              We are not affiliated with, endorsed by, or representing any UAE government authority.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {GOALS.map((goal) => (
            <article key={goal.title} className="rounded-lg border-t-4 border-yellow-600 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-blue-900">
                <i className={`fa-solid ${goal.icon} mr-2 text-yellow-600`}></i>
                {goal.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{goal.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection