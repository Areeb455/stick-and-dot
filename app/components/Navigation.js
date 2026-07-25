'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'glass-dark shadow-2xl py-4 backdrop-blur-2xl' 
        : 'bg-transparent py-8'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <div className={`${scrolled ? 'w-12 h-12' : 'w-14 h-14'} bg-gradient-to-br from-black to-gray-800 rounded-full transition-all duration-500 group-hover:scale-110 shadow-lg relative overflow-hidden`}>
              <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all duration-300"></div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className={`${scrolled ? 'text-xl' : 'text-2xl'} font-black tracking-tight transition-all duration-500 gradient-text`}>
              STICK & DOT
            </span>
            <span className="text-xs text-gray-600 italic -mt-1">Don't market, just mark!</span>
          </div>
        </Link>
        
        <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {[
            { href: '/', label: 'Home' },
            { href: '/marketing-automation-services', label: 'Marketing Automation Services' },
            { href: '/laser-scanner', label: 'Laser Scanner' },
            { href: '/privacy', label: 'Privacy' },
            { href: '/terms', label: 'Terms' },
            { href: '/contact', label: 'Contact' }
          ].map((item, index) => (
            <Link 
              key={index}
              href={item.href} 
              className="px-2.5 xl:px-4 py-2.5 text-xs xl:text-sm font-semibold hover:bg-black/5 rounded-full transition-all duration-300 relative group whitespace-nowrap"
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-8"></span>
            </Link>
          ))}        </div>

        {/* Mobile menu button */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-dark mt-4 mx-6 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
          <div className="flex flex-col p-6 space-y-4">
            {[
              { href: '/', label: 'Home' },
              { href: '/marketing-automation-services', label: 'Marketing Automation Services' },
              { href: '/laser-scanner', label: 'Laser Scanner' },
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
              { href: '/contact', label: 'Contact' }
            ].map((item, index) => (
              <Link 
                key={index}
                href={item.href}
                className="text-lg font-semibold hover:text-gray-600 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a 
              href="mailto:yusuf@stickanddot.com"
              className="text-center px-8 py-3 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-all button"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
