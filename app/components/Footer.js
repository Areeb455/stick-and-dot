import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 text-white py-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-white to-gray-300 rounded-full shadow-xl relative">
                <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse"></div>
              </div>
              <div>
                <div className="text-2xl font-black">STICK & DOT</div>
                <div className="text-xs text-gray-400 italic -mt-1">Don't market, just mark!</div>
              </div>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-bold mb-4">Get In Touch</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <a 
                href="mailto:yusuf@stickanddot.com" 
                className="block hover:text-white transition-colors duration-300 hover:underline"
              >
                yusuf@stickanddot.com
              </a>
              <a 
                href="tel:+919214350924" 
                className="block hover:text-white transition-colors duration-300 hover:underline"
              >
                +91 92143 50924
              </a>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>
        
        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-center items-center text-sm text-gray-400">
          <p>
            © 2026 <span className="font-bold">Stick and Dot Technologies Private Limited</span>. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
