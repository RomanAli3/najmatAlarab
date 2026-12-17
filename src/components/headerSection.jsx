import { useState, useEffect } from "react"
import { useForm, ValidationError } from "@formspree/react"

const LINKS = ["Home", "About", "Service", "Blog"]
const PHONE = "+971545049455"
const EMAIL = "najmatalarab1@gmail.com"

const inputClass =
  "w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
const primaryBtn =
  "cursor-pointer rounded-md bg-blue-900 px-4 py-2 text-center text-white transition-colors hover:bg-blue-800 disabled:opacity-60"

function HeaderSection() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState(null) // null | "choose" | "email"
  const [active, setActive] = useState("Home")
  const [showSuccess, setShowSuccess] = useState(false)
  const [state, handleSubmit, reset] = useForm("mojodbgq")

  useEffect(() => {
    if (!state.succeeded) return
    setModal(null)
    setShowSuccess(true)
  }, [state.succeeded])

  useEffect(() => {
    if (!showSuccess) return
    const timer = setTimeout(() => {
      setShowSuccess(false)
      reset?.() // taake form dobara bheja ja sake
    }, 3000)
    return () => clearTimeout(timer)
  }, [showSuccess])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setModal(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const openContact = () => {
    setMenuOpen(false)
    setModal("choose")
  }

  const navLinks = LINKS.map((name) => (
    <a
      key={name}
      href={`#${name}`}
      onClick={() => {
        setActive(name)
        setMenuOpen(false)
      }}
      className={`border-b-2 py-1 transition-colors ${
        active === name
          ? "border-yellow-600 text-blue-900"
          : "border-transparent text-slate-700 hover:text-blue-900"
      }`}
    >
      {name}
    </a>
  ))

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 shadow-md">
        {/* Top bar */}
        <div className="bg-blue-900 px-4 py-2 text-[11px] text-white sm:text-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <span className="hidden lg:block">📍 Al Baraha, Deira, Dubai, United Arab Emirates</span>
            <a href={`mailto:${EMAIL}`} className="hover:text-yellow-300">📧 {EMAIL}</a>
            <a href={`tel:${PHONE}`} className="whitespace-nowrap hover:text-yellow-300">📞 +971 54 504 9455</a>
            <span className="flex gap-3 text-base">
              <a href="https://www.instagram.com/najmatalarab1/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-yellow-300">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://web.facebook.com/profile.php?id=61591483978152" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-yellow-300">
                <i className="fa-brands fa-facebook"></i>
              </a>
            </span>
          </div>
        </div>

        {/* Navbar */}
        <div className="bg-white px-4 py-3">
          <nav className="mx-auto flex max-w-7xl items-center justify-between">
            <a href="#Home" onClick={() => setActive("Home")} className="flex items-center gap-2">
              <img src="/logo/icon.png" alt="Najmat Alarab logo" className="h-10 md:h-12" />
              <span>
                <span className="block text-base font-semibold leading-tight text-blue-900 md:text-xl">Najmat Alarab</span>
                <span className="block text-xs text-yellow-700 md:text-sm">Documents Clearing</span>
              </span>
            </a>

            <div className="hidden items-center gap-6 md:flex lg:text-lg">
              {navLinks}
              <button onClick={openContact} className={primaryBtn}>Contact</button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              className="h-10 w-10 cursor-pointer rounded-md bg-slate-100 text-blue-900 hover:bg-slate-200 md:hidden"
            >
              <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
          </nav>

          {menuOpen && (
            <div className="mt-3 flex flex-col items-center gap-2 border-t border-slate-200 pt-3 md:hidden">
              {navLinks}
              <button onClick={openContact} className={`${primaryBtn} w-full`}>Contact</button>
            </div>
          )}
        </div>
      </header>

      {/* Contact popup */}
      {modal && (
        <div
          onClick={() => setModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
          >
            <button onClick={() => setModal(null)} aria-label="Close" className="absolute right-4 top-3 cursor-pointer text-slate-500 hover:text-red-600">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <h2 className="mb-4 text-lg font-semibold text-blue-900">
              {modal === "email" ? "Send us a message" : "Contact us"}
            </h2>

            {modal === "choose" ? (
              <div className="flex flex-col gap-3">
                <a href="https://wa.me/971545049455" target="_blank" rel="noopener noreferrer" className="rounded-md bg-green-700 px-4 py-2 text-center text-white hover:bg-green-800">
                  <i className="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
                <button onClick={() => setModal("email")} className={primaryBtn}>
                  <i className="fa-regular fa-envelope"></i> Email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input type="text" name="Name" placeholder="Full name" required className={inputClass} />
                <input type="tel" name="Number" placeholder="Phone number" required className={inputClass} />
                <input type="email" name="email" placeholder="Email address" required className={inputClass} />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-sm text-red-600" />
                <textarea name="message" placeholder="Message" rows="3" className={inputClass} />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-sm text-red-600" />
                <ValidationError errors={state.errors} className="text-sm text-red-600" />
                <button type="submit" disabled={state.submitting} className={primaryBtn}>
                  {state.submitting ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {showSuccess && (
        <div role="status" className="fixed right-4 top-4 z-50 rounded-md border-l-4 border-green-600 bg-white p-4 text-green-700 shadow-lg">
          <i className="fa-solid fa-circle-check"></i> Message sent successfully!
        </div>
      )}
    </>
  )
}

export default HeaderSection