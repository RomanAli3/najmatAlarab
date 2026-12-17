const CONTACTS = [
  {
    icon: "fa-brands fa-whatsapp",
    label: "Phone / WhatsApp",
    value: "+971 54 504 9455",
    href: "https://wa.me/971545049455",
  },
  {
    icon: "fa-regular fa-envelope",
    label: "Email",
    value: "najmatalarab1@gmail.com",
    href: "mailto:najmatalarab1@gmail.com",
  },
  {
    icon: "fa-solid fa-location-dot",
    label: "Office address",
    value: "Al Baraha, Deira, Dubai, United Arab Emirates",
    href: "https://www.google.com/maps/search/?api=1&query=Al+Baraha+Deira+Dubai",
  },
]

function ContactSection() {
  return (
    <section id="Contact" className="scroll-mt-28 bg-blue-900 px-5 pt-14 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="poppins-extralight text-center text-2xl md:text-3xl">Contact us</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-yellow-600"></div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 rounded-lg bg-white/10 p-6 text-center transition-colors hover:bg-white/20"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-600">
                <i className={`${c.icon} text-xl`}></i>
              </span>
              <span className="font-semibold">{c.label}</span>
              <span className="break-all text-sm text-blue-100">{c.value}</span>
            </a>
          ))}
        </div>

        <p className="mt-10 border-t border-white/20 py-5 text-center text-xs text-blue-200">
          © {new Date().getFullYear()} Najmat Alarab Documents Clearing. All rights reserved.
          <br />
          A private company, not affiliated with any UAE government authority.
        </p>
      </div>
    </section>
  )
}

export default ContactSection