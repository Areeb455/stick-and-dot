export default function Terms() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-40 left-10 w-72 h-72 border-2 border-black/5 rounded-full animate-float"></div>
      <div className="absolute bottom-40 right-10 w-96 h-96 border-2 border-black/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-black rounded-full animate-pulse"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-16 animate-fade-in-scale">
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="decorative-dot"></div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black gradient-text">
              Terms of Service
            </h1>
            <div className="decorative-dot"></div>
          </div>
          <div className="decorative-line max-w-md mx-auto mb-6"></div>
          <p className="text-gray-600 text-xl font-semibold">
            Effective Date: February 15, 2026
          </p>
        </div>
        
        <div className="glass-dark p-10 rounded-2xl mb-12 hover-lift animate-fade-in-up">
          <p className="text-xl leading-relaxed">
            These Terms govern your use of <span className="font-bold">Stick & Dot products, services and website</span>. By accessing our services or utilising Stick & Dot hardware, you agree to the following:
          </p>
        </div>

        <div className="space-y-8">
          <section className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-1 relative group">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black to-gray-600 rounded-l-2xl"></div>
            <div className="pl-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">🏭</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 gradient-text">Professional Use</h2>
                  <div className="bg-white/50 p-6 rounded-xl">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Our products are designed specifically for <span className="font-bold">industrial, manufacturing, and commercial measurement purposes</span>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-2 relative group">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black to-gray-600 rounded-l-2xl"></div>
            <div className="pl-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">📐</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 gradient-text">Operational Guidance</h2>
                  <div className="bg-white/50 p-6 rounded-xl">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Generated reports are provided for guidance only. Users must <span className="font-bold">verify critical measurements</span> before final manufacturing execution.
                    </p>
                  </div>
                  <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-r-xl">
                    <p className="text-gray-700 font-semibold flex items-center">
                      <span className="text-2xl mr-3">⚠️</span>
                      Always double-check critical measurements
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-3 relative group">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black to-gray-600 rounded-l-2xl"></div>
            <div className="pl-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">💎</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 gradient-text">Intellectual Property</h2>
                  <div className="bg-white/50 p-6 rounded-xl">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      All proprietary <span className="font-bold">algorithms, firmware, software, and hardware designs</span> remain the sole property of Stick & Dot Technologies Private Limited.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-4 gap-3 mt-4">
                    <div className="bg-black/5 p-3 rounded-lg text-center">
                      <p className="text-2xl mb-1">⚙️</p>
                      <p className="text-sm font-semibold">Algorithms</p>
                    </div>
                    <div className="bg-black/5 p-3 rounded-lg text-center">
                      <p className="text-2xl mb-1">💿</p>
                      <p className="text-sm font-semibold">Firmware</p>
                    </div>
                    <div className="bg-black/5 p-3 rounded-lg text-center">
                      <p className="text-2xl mb-1">💻</p>
                      <p className="text-sm font-semibold">Software</p>
                    </div>
                    <div className="bg-black/5 p-3 rounded-lg text-center">
                      <p className="text-2xl mb-1">🔧</p>
                      <p className="text-sm font-semibold">Hardware</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-4 relative group">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black to-gray-600 rounded-l-2xl"></div>
            <div className="pl-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">🔐</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 gradient-text">Account & Security</h2>
                  <div className="bg-white/50 p-6 rounded-xl space-y-4">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Users are responsible for maintaining the <span className="font-bold">confidentiality of their cloud-integrated credentials</span>.
                    </p>
                    <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl">
                      <p className="text-gray-700 font-semibold">
                        We reserve the right to <span className="font-bold">suspend access</span> for security breaches, abuse, or policy violations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-5 relative group">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black to-gray-600 rounded-l-2xl"></div>
            <div className="pl-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">📊</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 gradient-text">Data Ownership</h2>
                  <div className="bg-white/50 p-6 rounded-xl">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      <span className="font-bold">Clients retain full ownership</span> of all measurement and operational data generated using Stick & Dot systems. We process this data only as required to deliver and improve our services.
                    </p>
                  </div>
                  <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-xl">
                    <p className="text-gray-700 font-semibold flex items-center">
                      <span className="text-2xl mr-3">✅</span>
                      Your data remains yours, always.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-6 relative group">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black to-gray-600 rounded-l-2xl"></div>
            <div className="pl-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">⚖️</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 gradient-text">Limitation of Liability</h2>
                  <div className="bg-white/50 p-6 rounded-xl">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Stick & Dot Technologies Private Limited shall not be liable for any <span className="font-bold">indirect, incidental, or consequential damages</span> (including manufacturing losses or data errors) arising from the use of our products.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-br from-black to-gray-900 text-white p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl animate-fade-in-up stagger-6">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
          </div>
          
          <div className="relative z-10">
            <div className="text-5xl mb-6">💬</div>
            <h2 className="text-3xl font-bold mb-4">Questions About These Terms?</h2>
            <p className="text-gray-300 leading-relaxed mb-8 text-lg max-w-2xl mx-auto">
              We're here to help. Reach out to our team for clarification or support.
            </p>
            <a 
              href="mailto:yusuf@stickanddot.com" 
              className="inline-flex items-center bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all duration-300 hover:scale-110 shadow-2xl button"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact Us at yusuf@stickanddot.com
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
