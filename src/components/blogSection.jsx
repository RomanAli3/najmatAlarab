const POSTERS = [1, 2, 3, 5, 6, 4].map((n) => `/posters/${n}.jpeg`)

const STATS = [
  { icon: "fa-thumbs-up", value: "5+", label: "Years of Experience" },
  { icon: "fa-globe", value: "20+", label: "Countries Served" },
  { icon: "fa-users", value: "100%", label: "Customer Satisfaction" },
]

const sliderCss = `
@keyframes poster-scroll { to { transform: translateX(-50%); } }
.poster-track { animation: poster-scroll 30s linear infinite; }
.poster-wrap:hover .poster-track,
.poster-wrap:focus-within .poster-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .poster-track { animation: none; }
  .poster-wrap { overflow-x: auto; }
}
`

function BlogSection() {
  return (
    <section id="Blog" className="scroll-mt-28 bg-white">
      <style>{sliderCss}</style>

      {/* Stats */}
      <div className="bg-blue-900 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-3 px-4 py-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-600">
                <i className={`fa-solid ${stat.icon} text-2xl`}></i>
              </div>
              <div>
                <p className="text-2xl font-bold md:text-4xl">{stat.value}</p>
                <p className="text-xs text-blue-100 md:text-base">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Posters */}
      <div className="py-12">
        <h2 className="poppins-extralight text-center text-2xl text-blue-900 md:text-3xl">Our latest updates</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-yellow-600"></div>

        <div className="poster-wrap mt-10 overflow-hidden">
          <div className="poster-track flex w-max">
            {[...POSTERS, ...POSTERS].map((poster, index) => {
              const copy = index >= POSTERS.length // loop ke liye duplicate
              return (
                <a
                  key={index}
                  href={poster}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={copy}
                  tabIndex={copy ? -1 : 0}
                  className="mr-4 block w-56 shrink-0 md:w-64"
                >
                  <img src={poster} alt={`Poster ${(index % POSTERS.length) + 1}`} className="h-auto w-full rounded-lg shadow-md" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogSection