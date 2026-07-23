export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 border-2 border-black/5 rounded-full animate-float"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 border-2 border-black/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-black rounded-full animate-pulse"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-20 animate-fade-in-scale">
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="decorative-dot"></div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black gradient-text">
              Get In Touch
            </h1>
            <div className="decorative-dot"></div>
          </div>
          <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            For partnerships, pilots or investment conversations, reach out to us
          </p>
          <div className="mt-6 decorative-line max-w-md mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Email Card */}
          <a 
            href="mailto:yusuf@stickanddot.com"
            className="glass-dark p-12 rounded-2xl hover-lift text-center group animate-fade-in-up stagger-1"
          >
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-black to-gray-800 rounded-full mx-auto shadow-2xl group-hover:shadow-3xl transition-all duration-300 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                <svg 
                  className="w-12 h-12 text-white relative z-10" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                  />
                </svg>
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-black rounded-full border-4 border-white flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 gradient-text">Email Us</h3>
            <p className="text-xl text-gray-700 group-hover:text-black transition-colors font-semibold">
              yusuf@stickanddot.com
            </p>
            <div className="mt-6 inline-flex items-center text-sm text-gray-600 group-hover:text-black transition-colors">
              We respond within 24 hours
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </a>

          {/* Phone Card */}
          <a 
            href="tel:+919214350924"
            className="glass-dark p-12 rounded-2xl hover-lift text-center group animate-fade-in-up stagger-2"
          >
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-black to-gray-800 rounded-full mx-auto shadow-2xl group-hover:shadow-3xl transition-all duration-300 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                <svg 
                  className="w-12 h-12 text-white relative z-10" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" 
                  />
                </svg>
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-black rounded-full border-4 border-white flex items-center justify-center animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 gradient-text">Call Us</h3>
            <p className="text-xl text-gray-700 group-hover:text-black transition-colors font-semibold">
              +91 92143 50924
            </p>
            <div className="mt-6 inline-flex items-center text-sm text-gray-600 group-hover:text-black transition-colors">
              Mon-Fri, 9 AM - 6 PM IST
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </a>
        </div>

        {/* Information Cards */}
        <div className="space-y-8 mb-16">
          <div className="glass-dark p-12 rounded-2xl hover-lift animate-fade-in-up stagger-3">
            <div className="text-6xl mb-6 text-center">🎯</div>
            <h2 className="text-4xl font-bold mb-8 text-center gradient-text">What We Offer</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white/50 rounded-xl hover:bg-white/70 transition-all">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="font-bold text-xl mb-3">Partnerships</h3>
                <p className="text-gray-700 leading-relaxed">Strategic collaborations for mutual growth and innovation</p>
              </div>
              <div className="text-center p-6 bg-white/50 rounded-xl hover:bg-white/70 transition-all">
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="font-bold text-xl mb-3">Pilot Programs</h3>
                <p className="text-gray-700 leading-relaxed">Test our solutions in your manufacturing environment</p>
              </div>
              <div className="text-center p-6 bg-white/50 rounded-xl hover:bg-white/70 transition-all">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="font-bold text-xl mb-3">Investment Opportunities</h3>
                <p className="text-gray-700 leading-relaxed">Join us in revolutionizing precision measurement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
