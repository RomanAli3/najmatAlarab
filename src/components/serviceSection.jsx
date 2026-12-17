import { useState, useEffect } from "react"
import { useForm, ValidationError } from "@formspree/react"

const SERVICES = [
  {
    title: "New Business Set Up",
    icon: "fa-building",
    items: [
      "New & Renewal Trade License Assistance",
      "Online EJARI (Commercial & Residential)",
      "Voucher Discount Assistance",
      "Freelance Visa Application Assistance",
      "Partner Visa Assistance",
      "Family Visa Assistance",
      "Quota Approval Assistance",
      "Same & Change Location Payment Voucher Assistance",
      "Overstay Fine Assistance",
    ],
  },
  {
    title: "Dubai 2 Year Freelance Visa Assistance",
    icon: "fa-address-card",
    items: [
      "Offer Letter (MOL) Assistance",
      "Labour Approval Assistance",
      "Visa Application Assistance",
      "Change of Status Assistance",
      "Labour Card Assistance",
      "Medical Test Assistance",
      "Emirates ID Application Assistance",
      "Visa Stamping Assistance",
      "ILOE Insurance Assistance",
      "NOC Assistance",
      "WPS Document Assistance",
    ],
  },
  {
    title: "Dubai 2 Year Freelance Visa",
    icon: "fa-stopwatch",
    items: [
      "New Business Setup Assistance",
      "New & Renewal Trade License Assistance",
      "Office, Shop & Residential EJARI Assistance",
      "Voucher Discount Assistance",
      "Freelance Visa Application Assistance",
      "Partner Visa Assistance",
      "Family Visa Assistance",
      "Quota Approval Assistance",
      "Same & Change Location Payment Voucher Assistance",
    ],
  },
  {
    title: "EJARI Services",
    icon: "fa-file-lines",
    items: [
      "Separate Office EJARI",
      "Business Center EJARI",
      "Residential EJARI",
      "Shop EJARI",
      "Labour Camp EJARI",
      "Warehouse EJARI",
      "EJARI Assistance for License Renewal",
      "EJARI Assistance for Labour Registration",
      "EJARI Assistance for Bank Account Opening",
    ],
  },
  {
    title: "Work Visa / Employment Visa Assistance",
    icon: "fa-users",
    items: [
      "Work Visa Application Assistance",
      "Documentation Assistance",
      "Medical Test & Emirates ID Assistance",
      "Residency Application Assistance",
      "Long-Term Work Visa Assistance",
      "Visa Duration Subject to Eligibility & Approval",
    ],
  },
  {
    title: "Business Setup In Dubai",
    icon: "fa-briefcase",
    items: [
      "Freezone, Mainland & Offshore Business Setup",
      "Trade License & PRO Service Assistance",
      "Company Formation & Residency Assistance",
    ],
  },
]

const inputClass =
  "w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"

function ServiceSection() {
  const [expanded, setExpanded] = useState(null)
  const [applyFor, setApplyFor] = useState(null) // selected service title
  const [showSuccess, setShowSuccess] = useState(false)
  const [state, handleSubmit, reset] = useForm("mojodbgq")

  useEffect(() => {
    if (!state.succeeded) return
    setApplyFor(null)
    setShowSuccess(true)
  }, [state.succeeded])

  useEffect(() => {
    if (!showSuccess) return
    const timer = setTimeout(() => {
      setShowSuccess(false)
      reset?.()
    }, 3000)
    return () => clearTimeout(timer)
  }, [showSuccess])

  return (
    <section id="Service" className="scroll-mt-28 bg-slate-100 px-5 py-14">
      <div className="mx-auto max-w-7xl">
        <h2 className="poppins-extralight text-center text-2xl text-blue-900 md:text-3xl">Our best services</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-yellow-600"></div>

        <div className="mt-10 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const open = expanded === index
            const visible = open ? service.items : service.items.slice(0, 5)

            return (
              <article key={service.title} className="flex flex-col rounded-lg border-t-4 border-yellow-600 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-900 text-white">
                    <i className={`fa-solid ${service.icon} text-lg`}></i>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-blue-900">{service.title}</h3>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {visible.map((item) => (
                    <li key={item} className="flex gap-2">
                      <i className="fa-solid fa-check mt-1 text-yellow-600"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {service.items.length > 5 && (
                  <button
                    onClick={() => setExpanded(open ? null : index)}
                    aria-expanded={open}
                    className="mt-3 cursor-pointer self-start text-sm font-medium text-blue-800 hover:underline"
                  >
                    {open ? "See less" : `See ${service.items.length - 5} more`}
                  </button>
                )}

                <button
                  onClick={() => setApplyFor(service.title)}
                  className="mt-5 cursor-pointer rounded-md border-2 border-blue-900 px-4 py-2 text-blue-900 transition-colors hover:bg-blue-900 hover:text-white"
                >
                  Apply now
                </button>
              </article>
            )
          })}
        </div>
      </div>

      {applyFor && (
        <div onClick={() => setApplyFor(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <button onClick={() => setApplyFor(null)} aria-label="Close" className="absolute right-4 top-3 cursor-pointer text-slate-500 hover:text-red-600">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <h3 className="pr-6 text-lg font-semibold text-blue-900">Apply now</h3>
            <p className="mb-4 text-sm text-slate-600">{applyFor}</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input type="hidden" name="Service" value={applyFor} />
              <input type="text" name="Name" placeholder="Full name" required className={inputClass} />
              <input type="tel" name="Number" placeholder="Phone number" required className={inputClass} />
              <input type="email" name="email" placeholder="Email address" required className={inputClass} />
              <ValidationError prefix="Email" field="email" errors={state.errors} className="text-sm text-red-600" />
              <textarea name="message" placeholder="Message" rows="3" className={inputClass} />
              <ValidationError errors={state.errors} className="text-sm text-red-600" />
              <button type="submit" disabled={state.submitting} className="cursor-pointer rounded-md bg-blue-900 px-4 py-2 text-white hover:bg-blue-800 disabled:opacity-60">
                {state.submitting ? "Sending..." : "Send application"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showSuccess && (
        <div role="status" className="fixed right-4 top-4 z-50 rounded-md border-l-4 border-green-600 bg-white p-4 text-green-700 shadow-lg">
          <i className="fa-solid fa-circle-check"></i> Message sent successfully!
        </div>
      )}
    </section>
  )
}

export default ServiceSection