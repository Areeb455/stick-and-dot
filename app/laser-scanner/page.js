export default function LaserScanner() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="container mx-auto max-w-4xl">

        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-scale">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black gradient-text mb-6">
            Laser Scanner
          </h1>
          <div className="w-96 max-w-full h-1.5 bg-gradient-to-r from-transparent via-black to-transparent mx-auto mb-3"></div>
          <div className="w-96 max-w-full h-0.5 bg-gradient-to-r from-transparent via-black/40 to-transparent mx-auto"></div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          <div className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-1">
            <p className="text-xl leading-relaxed text-gray-800">
              3D laser scanners capture the physical world with extreme accuracy but high costs keep them inaccessible in developing economies.
            </p>
          </div>

          <div className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-2">
            <p className="text-xl leading-relaxed text-gray-800">
              Stick &amp; Dot is building a cost-effective 3D laser scanner designed to make reality capture accessible. Our approach combines <span className="font-bold">smart industrial design</span>, <span className="font-bold">reverse engineering</span> and <span className="font-bold">strategic component sourcing</span>, reducing costs without compromising performance.
            </p>
          </div>
        </div>

        {/* Contact prompt */}
        <div className="mt-20 text-center animate-fade-in-up stagger-3">
          <p className="text-gray-600 text-lg mb-4">Interested in our Innovation?</p>
          <a
            href="mailto:yusuf@stickanddot.com"
            className="inline-flex items-center px-10 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-lg button"
          >
            Get in Touch
            <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

      </div>
    </div>
  )
}
