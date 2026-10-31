
import React from "react"
import '../App.css'
function AboutSection() {
    return(
<section id="About" className="min-h-[70vh] py-10">
  <h2 className="text-3xl poppins-extralight text-blue-800 text-center mb-10"><br/>
    About Us
  </h2>

  <div className="flex flex-col md:flex-row items-center justify-center gap-10 px-5">

    {/* Image */}
    <div className="flex-1 flex justify-center">
      <img
        src="/about.jpg"
        alt="Professional Document Clearing Services in Dubai"
        className="rounded-sm w-full max-w-md"
      />
    </div>

    {/* Content */}
 <div className="flex-1 max-w-2xl text-left">
  <h4 className="mb-5 leading-6 text-gray-700">
    Najmat Alarab Documents Clearing is a private document clearing and
    business consultancy company. We are not affiliated with, endorsed by,
    or representing any UAE government authority.

    We provide professional assistance with visa applications, immigration
    documentation, business documentation, and document clearing services
    across the UAE. Our goal is to simplify paperwork and provide clear
    guidance to individuals, families, and businesses throughout the
    application process.
  </h4>

  <p className="mb-5 leading-6 text-gray-700">
    Our experienced team is committed to providing accurate guidance,
    transparent processes, and timely support for visa and
    document-related requirements. Whether you need visa application
    assistance, business documentation support, or help understanding
    required procedures, we provide professional assistance based on your
    requirements and eligibility.
  </p>

  <p className="mb-4">
    <strong className="text-yellow-600">Our Mission:</strong> To provide
    reliable, transparent, and customer-focused document clearing and
    consultancy services while maintaining professionalism and integrity.
  </p>

  <p>
    <strong className="text-yellow-600">Our Vision:</strong> To become a
    trusted private document clearing and business consultancy provider in
    the UAE by delivering professional support and efficient solutions to
    our customers.
  </p>
</div>

  </div>
</section>

    )
}

export default AboutSection