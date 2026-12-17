import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import "../App.css"

const SERVICES = [
  { icon: "fa-globe", heading: "Visit Visa Assistance", para: "Assistance with tourist, business, and family visit visa applications for various countries." },
  { icon: "fa-briefcase", heading: "New Business Set Up", para: "Professional assistance with setting up and establishing new businesses in the UAE." },
  { icon: "fa-stamp", heading: "Visa & Document Assistance", para: "Assistance with visa stamping, renewals, Emirates ID typing, and document processing." },
  { icon: "fa-id-card", heading: "Trade License Assistance", para: "Support with new and renewal trade license applications in Dubai." },
  { icon: "fa-graduation-cap", heading: "Freelance Visa Assistance", para: "Assistance with freelance visa applications and related documentation for professionals." },
  { icon: "fa-users", heading: "Family Visa Assistance", para: "Assistance with family, spouse, and dependent visa applications, subject to eligibility and approval." },
  { icon: "fa-file-lines", heading: "Document Clearing", para: "Professional assistance with document attestation, legalization, typing, and related processing." },
  { icon: "fa-people-roof", heading: "PRO Services", para: "PRO, typing, documentation, and business support assistance for companies in the UAE." },
]

function HeroSection() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <>
      {/* Hero */}
      <section id="Home" className="relative flex min-h-screen w-full scroll-mt-28 items-start pt-32 pb-10 md:items-center md:pt-28">
        <div
          role="img"
          aria-label="Dubai visa services"
          className="absolute inset-0 bg-[url('/bg4.jpg')] bg-cover bg-center md:bg-[url('/bg3.jpg')]"
        ></div>
        <div className="smallDevice absolute inset-0"></div>

        <div data-aos="fade-up" className="relative z-10 mx-auto w-full max-w-7xl px-5">
          <div className="max-w-2xl">
            <p className="text-base font-medium text-yellow-700 md:text-2xl">Your journey, our expertise</p>
            <h1 className="poppins-extralight mt-2 text-3xl leading-tight text-blue-900 md:text-5xl lg:text-6xl">
              Najmat Alarab
              <br />
              Documents Clearing
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-800 md:text-base">
              A private document clearing and business consultancy company, providing professional visa,
              immigration, and document clearing services with accuracy, transparency, and dedicated
              customer support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/971545049455"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-blue-900 px-5 py-2.5 text-white transition-colors hover:bg-blue-800"
              >
                <i className="fa-brands fa-whatsapp"></i> Chat on WhatsApp
              </a>
              <a
                href="#Service"
                className="rounded-md border-2 border-yellow-700 px-5 py-2 text-yellow-700 transition-colors hover:bg-yellow-700 hover:text-white"
              >
                Explore services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="Service" className="scroll-mt-28 bg-slate-50 px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="poppins-extralight text-center text-2xl text-blue-900 md:text-3xl">
            Our visa & document services
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded bg-yellow-600"></div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((item, index) => (
              <div key={item.heading} data-aos="fade-up" data-aos-delay={(index % 4) * 100}>
                <article className="h-full rounded-lg border-t-4 border-yellow-600 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-900">
                    <i className={`fa-solid ${item.icon} text-2xl text-white`}></i>
                  </div>
                  <h3 className="mt-4 font-semibold text-blue-900">{item.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.para}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default HeroSection